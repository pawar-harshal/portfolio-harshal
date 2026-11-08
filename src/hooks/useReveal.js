import { useEffect, useRef, useState } from "react";

/**
 * React stand-in for the reference site's `data-reveal`/`data-stagger`
 * IntersectionObserver pass in main.js: once the element scrolls into
 * view, flip a class on and stop observing (reveal happens once).
 * Attach the returned ref to any element, then apply the "isVisible"
 * class (from index.css's [data-reveal]/[data-stagger] rules) when
 * `visible` is true.
 */
export default function useReveal({ rootMargin = "0px 0px -12% 0px" } = {}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [rootMargin]);

  return [ref, visible];
}
