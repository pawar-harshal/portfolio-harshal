import { useEffect, useRef } from "react";

// Pointer-follows-strength effect for "magnetic" CTAs (main.js's
// magnetic-button pass) — pulls the button a few px toward the
// pointer, falling off with distance. Fine-pointer + motion-safe only.
export default function useMagnetic() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    const strength = 0.32;
    const r = 90;
    const onMove = (e) => {
      const b = el.getBoundingClientRect();
      const mx = e.clientX - (b.left + b.width / 2);
      const my = e.clientY - (b.top + b.height / 2);
      const f = Math.max(0, 1 - Math.hypot(mx, my) / (r + b.width / 2));
      el.style.setProperty("--mx", `${(mx * strength * f).toFixed(1)}px`);
      el.style.setProperty("--my", `${(my * strength * f).toFixed(1)}px`);
    };
    const onLeave = () => {
      el.style.setProperty("--mx", "0px");
      el.style.setProperty("--my", "0px");
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return ref;
}
