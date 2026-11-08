import { FaRocket } from "react-icons/fa6";

import styles from "./WorkSection.module.css";
import { releases, impactStats } from "../../data/experience";
import useReveal from "../../hooks/useReveal";

function ReleaseCard({ release }) {
  const [ref, visible] = useReveal();
  return (
    <article
      ref={ref}
      className={`${styles.release} ${visible ? styles.isVisible : ""} ${release.current ? styles.isCurrent : styles.isPast}`}
    >
      <div className={styles.aside}>
        <span className={styles.tag}>{release.tag}</span>
        <h3 className={styles.co}>{release.company}</h3>
        <p className={styles.period}>{release.period}</p>
      </div>
      <div>
        <h4 className={styles.role}>
          {release.role}
          {release.current && <span className={styles.now}>now</span>}
        </h4>
        {Array.isArray(release.summary) ? (
          <ul className={styles.summaryList}>
            {release.summary.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        ) : (
          <p className={styles.summary}>{release.summary}</p>
        )}
        <div className={styles.chips}>
          {release.chips.map((chip) => (
            <span className={styles.chip} key={chip}>
              <span className={styles.chipDot} />
              {chip}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

function WorkSection() {
  const [headRef, headVisible] = useReveal();
  const [timelineRef, timelineVisible] = useReveal();
  const [impactRef, impactVisible] = useReveal();
  const [gridRef, gridVisible] = useReveal();

  return (
    <section id="work" className="section">
      <div className="container">
        <div ref={headRef} className="sectionHead">
          <span className={`eyebrow ${headVisible ? "isVisible" : ""}`} data-reveal="">
            <span className="idx">02</span> — git log --career
          </span>
          <h2 data-reveal="" className={headVisible ? "isVisible" : ""}>
            Where I&apos;ve worked.
          </h2>
        </div>

        <div ref={timelineRef} className={`${styles.timeline} ${timelineVisible ? styles.isVisible : ""}`}>
          <span className={styles.climb} aria-hidden="true">
            <FaRocket className={styles.climbIcon} />
          </span>
          {releases.map((r) => (
            <ReleaseCard release={r} key={r.id} />
          ))}
        </div>

        <div ref={impactRef} className={styles.impactStrip}>
          <span className={`eyebrow ${impactVisible ? "isVisible" : ""}`} data-reveal="">
            <span className="idx">02a</span> — git diff --stat
          </span>
          <h3 className={styles.impactTitle}>The year, diffed.</h3>
          <p className={styles.impactSub}>One year of commits, squashed into numbers.</p>

          <div ref={gridRef} className={`${styles.impactGrid} ${gridVisible ? "isVisible" : ""}`} data-stagger>
            {impactStats.map((s) => (
              <article className={styles.impactStat} key={s.label}>
                <strong className={`${styles.impactN} tnum`}>
                  {s.n}
                  <span>{s.suffix}</span>
                </strong>
                <span className={styles.impactL}>{s.label}</span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default WorkSection;
