import { useState } from "react";

import styles from "./StackSection.module.css";
import { yamlLines, stackCards } from "../../data/skills";
import useReveal from "../../hooks/useReveal";

function StackSection() {
  const [headRef, headVisible] = useReveal();
  const [stageRef, stageVisible] = useReveal();
  const [hotKeys, setHotKeys] = useState(null); // array of keys to highlight, or null

  const isLinking = hotKeys !== null;
  const lineIsHot = (key) => isLinking && hotKeys.includes(key);
  const cardIsHot = (card) => isLinking && card.keys.some((k) => hotKeys.includes(k));

  const enterLine = (key) => setHotKeys([key]);
  const enterCard = (card) => setHotKeys(card.keys);
  const leave = () => setHotKeys(null);

  return (
    <section id="stack" className="section">
      <div className="container">
        <div ref={headRef} className="sectionHead">
          <span className={`eyebrow ${headVisible ? "isVisible" : ""}`} data-reveal="">
            <span className="idx">04</span> — cat stack.yaml
          </span>
          <h2 data-reveal="" className={headVisible ? "isVisible" : ""}>
            The toolchain, declared.
          </h2>
        </div>

        <div ref={stageRef} className={`${styles.stage} ${stageVisible ? styles.isVisible : ""}`}>
          <div className={styles.copy}>
            <span className={styles.copyLabel}>production toolkit</span>
            <p>One year of solving real delivery, integration, and security problems in production.</p>
          </div>

          <div className={styles.surface}>
            <figure className={`${styles.spec} ${styles.specFig} ${isLinking ? styles.isLinking : ""}`}>
              <figcaption className={styles.caption}>
                <span className={styles.captionDot} />
                <span className={styles.path}>cerelabs/</span>stack.yaml
                <span className={styles.path}>· tracked · drift checked</span>
                <span className={styles.hint}>hover a card ↓</span>
              </figcaption>
              <div className={styles.mask}>
                <pre className={styles.pre}>
                  {yamlLines.map((line, i) => (
                    <span
                      className={`${styles.ln} ${lineIsHot(line.key) ? styles.isHot : ""}`}
                      key={line.key}
                      onPointerEnter={() => enterLine(line.key)}
                      onPointerLeave={leave}
                    >
                      <span className={styles.no}>{i + 1}</span>
                      <span>
                        <span className={styles.k}>{line.key}</span>
                        <span className={styles.p}>:</span> <span className={styles.p}>[</span>
                        {line.values.map((v, vi) => (
                          <span key={v}>
                            <span className={styles.v}>{v}</span>
                            {vi < line.values.length - 1 && <span className={styles.p}>, </span>}
                          </span>
                        ))}
                        <span className={styles.p}>]</span>
                      </span>
                    </span>
                  ))}
                </pre>
              </div>
            </figure>

            <div className={styles.cards}>
              {stackCards.map((card) => (
                <article
                  className={`${styles.card} ${cardIsHot(card) ? styles.cardHot : ""}`}
                  key={card.k}
                  onPointerEnter={() => enterCard(card)}
                  onPointerLeave={leave}
                >
                  <span className={styles.cardK}>{card.k}</span>
                  <strong>{card.title}</strong>
                  <p>{card.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default StackSection;
