import styles from "./HeroSection.module.css";
import HeroCanvas from "./HeroCanvas";
import profile from "../../data/profile";
import useDecode from "../../hooks/useDecode";
import useMagnetic from "../../hooks/useMagnetic";
import { scrollToSection } from "../../utils/helper";

function HeroSection({ preloaderDone }) {
  const line1 = useDecode("HARSHAL", { active: preloaderDone, delay: 0, duration: 850 });
  const line2 = useDecode("PAWAR", { active: preloaderDone, delay: 130, duration: 1000 });
  const connectRef = useMagnetic();

  const go = (key) => (e) => {
    e.preventDefault();
    scrollToSection(key);
  };

  return (
    <section id="hero" className={`${styles.hero} ${preloaderDone ? styles.isIn : ""}`}>
      <HeroCanvas canvasClassName={styles.canvas} />

      <div className={`container ${styles.inner}`}>
        <div className={styles.grid}>
          <div>
            <span className={`eyebrow ${styles.eyebrow}`}>
              {profile.role} <span className={styles.reg}>&nbsp;· {profile.locationShort}</span>
            </span>

            <h1 className={styles.title} aria-label="Harshal Pawar">
              <span className={`${styles.line} ${styles.lineFill}`}>{line1}</span>
              <span className={`${styles.line} ${styles.lineGrad}`}>
                {line2}
                <span className={styles.blink} aria-hidden="true" />
              </span>
            </h1>

            <p className={`lead ${styles.lead}`}>
              I design and build <span className={styles.em}>secure, AI-powered systems end-to-end</span> —
              backend, database, and frontend — that teams actually ship.
            </p>

            <div className={styles.actions}>
              <a
                ref={connectRef}
                className="btn btnPrimary btnLg magnetic"
                href="#contact"
                onClick={go("contact")}
                data-cursor="connect"
              >
                Let&apos;s connect
                <svg className="btn__ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
              <a className="btn btnGhost btnLg" href="#work" onClick={go("work")} data-cursor="open">
                <svg className="btn__ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 6h16M4 12h16M4 18h10" />
                </svg>
                View the work
              </a>
            </div>
          </div>

          {/* Git graph — a release, drawn live */}
          <div className={styles.graph} aria-hidden="true">
            <svg className={styles.git} viewBox="0 0 420 560" fill="none">
              <path className="g-line g-main" d="M150 20 V 540" pathLength="1" />
              <path
                className="g-line g-branch"
                d="M150 120 C 150 168, 300 156, 300 204 V 356 C 300 404, 150 392, 150 440"
                pathLength="1"
              />
              <path
                className="g-flow"
                d="M150 120 C 150 168, 300 156, 300 204 V 356 C 300 404, 150 392, 150 440"
                pathLength="1"
              />

              <g className="g-commit" data-cursor="a1f3c9d">
                <circle className="g-hit" cx="150" cy="60" r="22" />
                <circle className="g-c g-c--main d1" cx="150" cy="60" r="7" />
                <text className="g-t g-t--dim d1" x="130" y="64" textAnchor="end">main</text>
              </g>
              <g className="g-commit" data-cursor="7be210a">
                <circle className="g-hit" cx="150" cy="120" r="22" />
                <circle className="g-c g-c--acc d2" cx="150" cy="120" r="7" />
                <text className="g-t d2" x="130" y="124" textAnchor="end">start a new feature</text>
              </g>
              <g className="g-commit" data-cursor="3cfa88e">
                <circle className="g-hit" cx="300" cy="240" r="22" />
                <circle className="g-c g-c--acc d3" cx="300" cy="240" r="7" />
                <text className="g-t d3" x="320" y="244">build it</text>
              </g>
              <g className="g-commit" data-cursor="9e02f1b">
                <circle className="g-hit" cx="300" cy="320" r="22" />
                <circle className="g-c g-c--acc d4" cx="300" cy="320" r="7" />
                <text className="g-t g-t--acc d4" x="320" y="324">test it</text>
              </g>
              <g className="g-commit" data-cursor="c04bd77">
                <circle className="g-hit" cx="150" cy="440" r="22" />
                <circle className="g-c g-c--acc d5" cx="150" cy="440" r="7" />
                <text className="g-t d5" x="130" y="444" textAnchor="end">merge to production</text>
              </g>

              <g className="g-commit g-head" data-cursor="HEAD → v1.0">
                <circle className="g-hit" cx="150" cy="505" r="26" />
                <circle className="g-c g-c--acc d5" cx="150" cy="505" r="8" />
                <circle className="g-ring" cx="150" cy="505" r="9" />
                <g className="g-tag">
                  <g className="g-tag__in">
                    <rect x="174" y="491" width="134" height="28" rx="14" />
                    <text x="241" y="509" textAnchor="middle">live & shipped</text>
                  </g>
                </g>
              </g>
            </svg>
          </div>
        </div>
      </div>

      <a className={styles.scrollCue} href="#about" aria-label="Scroll down" data-cursor="scroll" onClick={go("about")}>
        <span className={styles.scrollTxt}>scroll</span>
        <span className={styles.rail} />
      </a>
    </section>
  );
}

export default HeroSection;
