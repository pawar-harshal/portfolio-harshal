import { useEffect, useRef, useState } from "react";

import styles from "./Header.module.css";
import config from "../../data/config";
import profile from "../../data/profile";
import useLiveClock from "../../hooks/useLiveClock";
import useMagnetic from "../../hooks/useMagnetic";
import { scrollToSection } from "../../utils/helper";

function Header({ theme, toggleTheme, activeSection }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const clock = useLiveClock();
  const ctaRef = useMagnetic();
  const navRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      navRef.current?.style.setProperty("--scroll", Math.min(1, window.scrollY / max).toFixed(4));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const go = (key) => (e) => {
    e.preventDefault();
    setIsOpen(false);
    scrollToSection(key);
  };

  return (
    <header className={`${styles.siteHeader} ${isScrolled ? styles.isScrolled : ""}`}>
      <nav ref={navRef} className={`${styles.nav} ${isOpen ? styles.isOpen : ""}`} aria-label="Primary">
        <a className={styles.brand} href="#hero" onClick={go("hero")} aria-label={`${profile.name} — home`}>
          <span className={styles.brandMark}>HP</span>
          <span className={styles.brandName}>
            Harshal&nbsp;Pawar <span className={styles.role}>— {profile.role}</span>
          </span>
        </a>

        <div className={styles.navLinks}>
          {config.sections.map((s) => (
            <a
              key={s.key}
              className={`${styles.navLink} ${activeSection === s.key ? styles.isActive : ""}`}
              href={`#${s.key}`}
              onClick={go(s.key)}
              aria-current={activeSection === s.key ? "page" : undefined}
            >
              {s.label}
            </a>
          ))}
        </div>

        <div className={styles.navRight}>
          <span className={styles.navStatus} title={`Local time · ${profile.locationShort}`}>
            <span className={styles.live} />
            available
            <span className={`${styles.clock} tnum`}>{clock}</span>
          </span>

          <button
            className={`${styles.themeToggle} ${theme === "light" ? styles.isLight : ""}`}
            type="button"
            aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
            data-cursor="theme"
            onClick={toggleTheme}
          >
            <svg className={styles.ttSun} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
            </svg>
            <svg className={styles.ttMoon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
            </svg>
          </button>

          <a
            className={`btn btnGhost ${styles.navCta}`}
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
            data-cursor="open"
          >
            Resume
          </a>

          <a
            ref={ctaRef}
            className={`btn btnPrimary ${styles.navCta} magnetic`}
            href="#contact"
            onClick={go("contact")}
            data-cursor="connect"
          >
            Let&apos;s talk
          </a>

          <button
            className={styles.navToggle}
            type="button"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
            onClick={() => setIsOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Header;
