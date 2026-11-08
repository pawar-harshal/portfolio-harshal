import { useEffect, useRef, useState } from "react";

import styles from "./Preloader.module.css";

// Stage definitions: [activateAt%, doneAt%, status message]. Same
// shape/timings as preloader.js's `plan`, copy adapted from a
// deployment pipeline to a build pipeline for a developer portfolio.
const PLAN = [
  { key: "build", on: 2, done: 24, msg: "compiling components & bundling assets" },
  { key: "test", on: 26, done: 54, msg: "running unit & integration checks" },
  { key: "deploy", on: 56, done: 84, msg: "shipping to production" },
  { key: "release", on: 86, done: 99, msg: "verifying build integrity" },
];

const ICONS = {
  build: (
    <path d="m8 3-6 9 6 9M16 3l6 9-6 9M14 3l-4 18" />
  ),
  test: (
    <path d="M9 3v6l-5 9a2 2 0 0 0 1.8 3h12.4A2 2 0 0 0 20 18l-5-9V3M8 3h8M8 14h8" />
  ),
  deploy: (
    <>
      <path d="m4.5 16.5 3 3M9 15l-4.5 1.5M14 6l4 4M12.5 2.5 6 9l-2 5 5-2 6.5-6.5a3.5 3.5 0 0 0-3-3z" />
      <path d="M15 9a3.5 3.5 0 0 0-3-3" />
    </>
  ),
  release: (
    <>
      <path d="M12 2 3 7v10l9 5 9-5V7z" />
      <path d="m3 7 9 5 9-5M12 12v10" />
    </>
  ),
};

const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

/**
 * CI/CD-style deploy sequence preloader — direct behavioral port of
 * preloader.js (eased 0→100% progress over ~2.1s, stage dots
 * activating/completing along the way, then a clip-path curtain
 * reveal) rewritten as a React effect instead of imperative DOM code.
 * Calls onDone() once the curtain has fully revealed so the hero's
 * entrance animation (decode text, fade-ins) can start in sync.
 */
function Preloader({ onDone }) {
  const [pct, setPct] = useState(0);
  const [statusMsg, setStatusMsg] = useState("initializing build environment…");
  const [statusOk, setStatusOk] = useState(false);
  const [stageState, setStageState] = useState({ build: "", test: "", deploy: "", release: "" });
  const [isDone, setIsDone] = useState(false);
  const [mounted, setMounted] = useState(true);
  const doneRef = useRef(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const apply = (p) => {
      setPct(p);
      setStageState((prev) => {
        const next = { ...prev };
        PLAN.forEach((s) => {
          if (p >= s.done) next[s.key] = "done";
          else if (p >= s.on && next[s.key] !== "done") {
            next[s.key] = "active";
            setStatusMsg(s.msg);
            setStatusOk(false);
          }
        });
        return next;
      });
    };

    const reveal = () => {
      setStatusMsg("build successful · live");
      setStatusOk(true);
      setPct(100);
      setTimeout(
        () => {
          setIsDone(true);
          onDone?.();
          setTimeout(() => setMounted(false), 1000);
        },
        reduce ? 120 : 480,
      );
    };

    if (reduce) {
      setStageState({ build: "done", test: "done", deploy: "done", release: "done" });
      apply(100);
      reveal();
      return;
    }

    const DURATION = 2100;
    let start = null;
    let raf;
    const frame = (now) => {
      if (start === null) start = now;
      const t = Math.min((now - start) / DURATION, 1);
      apply(easeInOut(t) * 100);
      if (t < 1) raf = requestAnimationFrame(frame);
      else if (!doneRef.current) {
        doneRef.current = true;
        reveal();
      }
    };
    const kick = setTimeout(() => {
      raf = requestAnimationFrame(frame);
    }, 260);
    const safety = setTimeout(() => {
      if (!doneRef.current) {
        doneRef.current = true;
        apply(100);
        reveal();
      }
    }, 5200);

    return () => {
      clearTimeout(kick);
      clearTimeout(safety);
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    document.body.classList.toggle("is-loading", mounted);
  }, [mounted]);

  if (!mounted) return null;

  return (
    <div className={`${styles.preloader} ${isDone ? styles.isDone : ""}`} role="status" aria-live="polite" aria-label="Loading">
      <div className={styles.glow} />
      <div className={styles.scan} />
      <div className={styles.boot}>
        <div className={styles.cmd}>
          <span className={styles.prompt}>harshal@prod</span>
          <span>:~$ build --env production --portfolio</span>
          <span className={styles.caret} />
        </div>

        <div className={styles.pipeline} aria-hidden="true">
          <div className={styles.track}>
            <span className={styles.fill} style={{ width: `${pct}%` }} />
          </div>
          {PLAN.map((s) => (
            <div key={s.key} className={`${styles.stage} ${stageState[s.key] === "active" ? styles.isActive : ""} ${stageState[s.key] === "done" ? styles.isDone : ""}`}>
              <div className={styles.dot}>
                <svg className="default" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {ICONS[s.key]}
                </svg>
                <span className={styles.spin} />
                <svg className={styles.check} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </div>
              <span className={styles.label}>{s.key[0].toUpperCase() + s.key.slice(1)}</span>
            </div>
          ))}
        </div>

        <div className={styles.foot}>
          <div className={styles.status}>
            {statusOk ? (
              <span className="text-accent">✓ {statusMsg}</span>
            ) : (
              <>
                <span className="text-muted">›</span> {statusMsg}
                <span className="text-muted">…</span>
              </>
            )}
          </div>
          <div className={styles.pct}>
            <span className="tnum">{Math.round(pct)}</span>
            <span className={styles.s}>%</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Preloader;
