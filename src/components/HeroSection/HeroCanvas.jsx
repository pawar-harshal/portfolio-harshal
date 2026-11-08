import { useEffect, useRef } from "react";

/**
 * Ambient hero backdrop — a quiet field of drifting dust/star
 * particles with gentle cursor-parallax and an occasional "deploy
 * pulse" streak, theme-aware (reads data-theme on <html> so colors
 * flip with the toggle). A simplified cousin of the reference site's
 * astronomically-accurate night-sky canvas: same visual language
 * (faint dust, soft parallax, rare meteor) without computing real
 * star positions, since the payoff there is invisible at this scale.
 */
function HeroCanvas({ canvasClassName }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const DPR = Math.min(window.devicePixelRatio || 1, 1.5);

    let W = 0;
    let H = 0;
    let dust = [];
    let meteors = [];
    let frameN = 0;
    let running = false;
    let raf;
    const mouse = { x: -9999, y: -9999, active: false };
    let ox = 0;
    let oy = 0;

    function palette() {
      return document.documentElement.getAttribute("data-theme") === "light"
        ? { star: "13,18,16", acc: "13,122,78", dim: 0.8 }
        : { star: "244,246,248", acc: "62,207,142", dim: 1 };
    }
    let PAL = palette();
    const onThemeChange = () => {
      PAL = palette();
    };
    window.addEventListener("themechange", onThemeChange);

    function build() {
      dust = [];
      meteors = [];
      const n = Math.min(140, Math.round((W * H) / 9000));
      for (let i = 0; i < n; i++) {
        const deep = Math.random() < 0.55;
        dust.push({
          x: Math.random() * W,
          y: Math.random() * H,
          r: 0.4 + Math.pow(Math.random(), 2.2) * (deep ? 0.6 : 1.0),
          a: 0.1 + Math.random() * (deep ? 0.2 : 0.3),
          tw: 0.35 + Math.random() * 1.15,
          ph: Math.random() * 6.283,
          green: Math.random() < 0.12,
          deep,
        });
      }
    }
    function size() {
      const r = canvas.getBoundingClientRect();
      W = r.width;
      H = r.height;
      canvas.width = Math.floor(W * DPR);
      canvas.height = Math.floor(H * DPR);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      build();
    }
    function spawnMeteor() {
      const ltr = Math.random() < 0.7;
      meteors.push({
        x: W * (0.1 + Math.random() * 0.6),
        y: H * (0.04 + Math.random() * 0.3),
        vx: (ltr ? 1 : -1) * (5.5 + Math.random() * 3),
        vy: 2.2 + Math.random() * 1.6,
        life: 0,
        max: 36 + ((Math.random() * 22) | 0),
      });
    }
    function draw(animate) {
      ctx.clearRect(0, 0, W, H);
      const t = performance.now() / 1000;
      const dim = PAL.dim;

      const ptx = mouse.active ? (mouse.x / W - 0.5) * 2 : 0;
      const pty = mouse.active ? (mouse.y / H - 0.5) * 2 : 0;
      if (animate) {
        ox += (ptx - ox) * 0.03;
        oy += (pty - oy) * 0.03;
      }

      for (let i = 0; i < dust.length; i++) {
        const s = dust[i];
        let al = s.a;
        if (animate) al *= 0.7 + 0.3 * Math.sin(s.ph + t * s.tw * 3.2);
        const px = s.x + ox * (s.deep ? 4 : 9);
        const py = s.y + oy * (s.deep ? 3 : 6);
        ctx.fillStyle = `rgba(${s.green ? PAL.acc : PAL.star},${(al * dim).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, 6.2832);
        ctx.fill();
      }

      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        if (animate) {
          m.x += m.vx;
          m.y += m.vy;
          m.life++;
        }
        if (m.life >= m.max) {
          meteors.splice(i, 1);
          continue;
        }
        const k = Math.sin(3.1416 * (m.life / m.max));
        const tailX = m.x - m.vx * 9;
        const tailY = m.y - m.vy * 9;
        const lg = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
        lg.addColorStop(0, `rgba(${PAL.acc},${(0.55 * k * dim).toFixed(3)})`);
        lg.addColorStop(1, `rgba(${PAL.acc},0)`);
        ctx.strokeStyle = lg;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();
        ctx.fillStyle = `rgba(${PAL.star},${(0.85 * k * dim).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, 1.3, 0, 6.2832);
        ctx.fill();
      }
    }
    function loop() {
      if (document.hidden) {
        running = false;
        return;
      }
      frameN++;
      if (frameN % 320 === 0 && Math.random() < 0.55 && meteors.length < 2) spawnMeteor();
      draw(true);
      raf = requestAnimationFrame(loop);
    }
    function start() {
      if (!running && !reduce) {
        running = true;
        raf = requestAnimationFrame(loop);
      }
    }
    function onVisibility() {
      if (!document.hidden) start();
    }
    function onPointerMove(e) {
      const r = canvas.getBoundingClientRect();
      if (e.clientY < r.bottom && e.clientY > r.top) {
        mouse.x = e.clientX - r.left;
        mouse.y = e.clientY - r.top;
        mouse.active = true;
      } else {
        mouse.active = false;
      }
    }

    canvas.style.pointerEvents = "none";
    document.addEventListener("visibilitychange", onVisibility);
    document.addEventListener("pointermove", onPointerMove, { passive: true });

    let rt;
    const onResize = () => {
      clearTimeout(rt);
      rt = setTimeout(size, 200);
    };
    window.addEventListener("resize", onResize);

    size();
    if (reduce) draw(false);
    else start();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      document.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("themechange", onThemeChange);
    };
  }, []);

  return <canvas ref={canvasRef} className={canvasClassName} aria-hidden="true" />;
}

export default HeroCanvas;
