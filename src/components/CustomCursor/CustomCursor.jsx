import { useEffect, useRef } from "react";

/**
 * Quiet-signal custom cursor — 1:1 dot + a softly-lagging orbit ring
 * + a restrained action label read from the hovered element's
 * data-cursor attribute. Direct port of cursor.js's DOM-manipulation
 * approach (not React state) because this runs every pointermove
 * frame; routing that through React re-renders would be wasteful and
 * laggy. Fine-pointer + motion-safe only, exactly like the reference.
 */
function CustomCursor() {
  const rootRef = useRef(null);
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    document.body.classList.add("hasCursor");
    const root = rootRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;

    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 2;
    let rx = tx;
    let ry = ty;
    let visible = false;
    let currentTarget = null;
    let idleTimer = null;
    let raf = null;

    function setLabel(text) {
      if (!text) {
        root.classList.remove("hasLabel");
        label.textContent = "";
        return;
      }
      label.textContent = text;
      root.classList.add("hasLabel");
    }

    function move(e) {
      tx = e.clientX;
      ty = e.clientY;
      if (!visible) {
        rx = tx;
        ry = ty;
        visible = true;
        root.classList.add("isVisible");
      }
      dot.style.transform = `translate3d(${tx}px,${ty}px,0) translate(-50%,-50%)`;
      root.classList.remove("isIdle", "isOut");
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => root.classList.add("isIdle"), 2200);
    }

    function frame() {
      rx += (tx - rx) * 0.32;
      ry += (ty - ry) * 0.32;
      ring.style.transform = `translate3d(${rx}px,${ry}px,0) translate(-50%,-50%)`;
      label.style.transform = `translate3d(${rx + 18}px,${ry + 20}px,0)`;
      raf = requestAnimationFrame(frame);
    }

    function onDown() {
      root.classList.add("isDown");
    }
    function onUp() {
      root.classList.remove("isDown");
    }
    function onLeaveDoc() {
      root.classList.add("isOut");
    }
    function onEnterDoc() {
      root.classList.remove("isOut");
    }
    function onOver(e) {
      const t = e.target.closest?.("a, button, [data-cursor], input, textarea, select, .marquee__item");
      if (!t) {
        currentTarget = null;
        root.classList.remove("isHover", "isText");
        setLabel("");
        return;
      }
      if (t.matches("input, textarea, select")) {
        currentTarget = null;
        root.classList.remove("isHover");
        root.classList.add("isText");
        setLabel("");
        return;
      }
      currentTarget = t;
      root.classList.add("isHover");
      root.classList.remove("isText");
      setLabel(t.getAttribute("data-cursor"));
    }
    function onOut(e) {
      if (!currentTarget) return;
      if (e.relatedTarget && currentTarget.contains(e.relatedTarget)) return;
      currentTarget = null;
      root.classList.remove("isHover", "isText");
      setLabel("");
    }

    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("pointerup", onUp);
    document.addEventListener("pointerleave", onLeaveDoc);
    document.addEventListener("pointerenter", onEnterDoc);
    document.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("pointerout", onOut, { passive: true });
    frame();

    return () => {
      document.body.classList.remove("hasCursor");
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointerleave", onLeaveDoc);
      document.removeEventListener("pointerenter", onEnterDoc);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerout", onOut);
      cancelAnimationFrame(raf);
      clearTimeout(idleTimer);
    };
  }, []);

  return (
    <div className="cursor" ref={rootRef} aria-hidden="true">
      <div className="cursor__ring" ref={ringRef} />
      <div className="cursor__dot" ref={dotRef} />
      <div className="cursor__label" ref={labelRef} />
    </div>
  );
}

export default CustomCursor;
