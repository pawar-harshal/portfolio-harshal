import { useEffect, useState } from "react";
import config from "../data/config";

// Tracks which section anchor is currently in view so Header can
// highlight the matching nav link — same rootMargin band main.js uses
// (-45% top / -50% bottom) so the "active" section flips right around
// the vertical center of the viewport, not at its edges.
export default function useScrollSpy() {
  const [active, setActive] = useState(config.sections[0]?.key || "hero");

  useEffect(() => {
    const sections = config.sections
      .map((s) => document.getElementById(s.key))
      .filter(Boolean);
    if (!sections.length || !("IntersectionObserver" in window)) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  return active;
}
