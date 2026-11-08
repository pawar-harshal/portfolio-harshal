import { useEffect, useRef, useState } from "react";

const GLYPHS = "#</>{}[]=+*^:~10";

// Scramble→settle text decode (left to right), matching main.js's
// decode(): starts width-stable at the final string's length so
// layout never jumps, then resolves character-by-character.
export function decodeText(final, duration, onFrame, onDone) {
  const len = final.length;
  let t0 = null;
  function frame(now) {
    if (t0 === null) t0 = now;
    const p = Math.min((now - t0) / duration, 1);
    const settled = Math.floor(p * len);
    let out = final.slice(0, settled);
    for (let i = settled; i < len; i++) {
      out += final[i] === " " ? " " : GLYPHS[(Math.random() * GLYPHS.length) | 0];
    }
    onFrame(out);
    if (p < 1) requestAnimationFrame(frame);
    else onDone?.();
  }
  requestAnimationFrame(frame);
}

/**
 * Runs the decode effect on mount once `active` flips true (fired
 * after the preloader finishes), with an optional stagger delay —
 * mirrors runDecodes()'s per-line i*130ms stagger in main.js.
 */
export default function useDecode(final, { active, delay = 0, duration = 900 } = {}) {
  const [text, setText] = useState(final);
  const ran = useRef(false);

  useEffect(() => {
    if (!active || ran.current) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setText(final);
      ran.current = true;
      return;
    }
    ran.current = true;
    const id = setTimeout(() => {
      decodeText(final, duration, setText);
    }, delay);
    return () => clearTimeout(id);
  }, [active, final, delay, duration]);

  return text;
}
