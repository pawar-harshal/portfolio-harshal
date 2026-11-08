import { useDispatch, useSelector } from "react-redux";
import { FaGithub, FaArrowUpRightFromSquare, FaLock, FaCircle, FaYoutube, FaFilePdf } from "react-icons/fa6";

import styles from "./ProjectsSection.module.css";
import { selectFilteredProjects, setFilter } from "../../store/projectsSlice";
import useReveal from "../../hooks/useReveal";

// Deterministic mint/accent-toned gradient pairs — most of these are
// internal enterprise tools with no public screenshot to show
// honestly, so each card gets a generated header instead, same idea
// as a repo's auto-generated social-preview card.
const GRADIENTS = [
  ["#1f8f63", "#3ecf8e"],
  ["#0d7a4e", "#5ff0ab"],
  ["#16191f", "#1f8f63"],
  ["#2c6e57", "#5ff0ab"],
];

const initialsOf = (title) =>
  title
    .replace(/\s+[—–]\s+.*$/, "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

function ProjectCard({ project }) {
  const [ref, visible] = useReveal();
  const [from, to] = GRADIENTS[project.id % GRADIENTS.length];
  const isBuilding = project.status === "building";
  const isEnterprise = project.scope === "Enterprise";
  const primaryLink = project.live || project.github;
  const ArtTag = primaryLink ? "a" : "div";
  const artLinkProps = primaryLink
    ? { href: primaryLink, target: "_blank", rel: "noreferrer", "data-cursor": "open" }
    : {};

  return (
    <article
      ref={ref}
      className={`${styles.card} ${project.featured ? styles.cardFeatured : ""} hasSpotlight`}
      style={{ opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(20px)", transition: "opacity 0.5s var(--ease-out), transform 0.5s var(--ease-out)" }}
    >
      <span className="spotlight" aria-hidden="true" />
      <ArtTag
        className={styles.art}
        style={project.image ? undefined : { background: `linear-gradient(135deg, ${from}, ${to})` }}
        {...artLinkProps}
      >
        {project.image ? (
          <img className={styles.artImage} src={project.image} alt={`${project.title} screenshot`} loading="lazy" />
        ) : (
          <>
            <span className={styles.artGrid} aria-hidden="true" />
            <span className={styles.artMonogram}>{initialsOf(project.title)}</span>
          </>
        )}
        <div className={styles.badges}>
          <span className={styles.badge}>
            {isEnterprise ? <FaLock /> : <FaGithub />}
            {isEnterprise ? project.company || "Enterprise" : "Personal"}
          </span>
          <span className={`${styles.badge} ${isBuilding ? styles.badgeBuilding : styles.badgeShipped}`}>
            <FaCircle className={styles.statusDot} />
            {isBuilding ? "Building" : "Shipped"}
          </span>
        </div>
      </ArtTag>

      <div className={styles.body}>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.description}>{project.description}</p>
        <div className={styles.tags}>
          {project.tags.map((tag) => (
            <span className={styles.tag} key={tag}>
              {tag}
            </span>
          ))}
        </div>
        <div className={styles.links}>
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer" className={styles.link} data-cursor="open">
              <FaGithub /> Code
            </a>
          )}
          {project.live && (
            <a href={project.live} target="_blank" rel="noreferrer" className={styles.link} data-cursor="open">
              <FaArrowUpRightFromSquare /> Live Demo
            </a>
          )}
          {project.video && (
            <a href={project.video} target="_blank" rel="noreferrer" className={styles.link} data-cursor="open">
              <FaYoutube /> Watch Demo
            </a>
          )}
          {project.document && (
            <a href={project.document} target="_blank" rel="noreferrer" className={styles.link} data-cursor="open">
              <FaFilePdf /> Case Study
            </a>
          )}
          {!project.github && !project.live && !project.video && !project.document && (
            <span className={styles.linkMuted}>
              <FaLock /> {isEnterprise ? "Private codebase · Internal tool" : "Not public yet"}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

function ProjectsSection() {
  const dispatch = useDispatch();
  const projects = useSelector(selectFilteredProjects);
  const allTags = useSelector((state) => state.projects.allTags);
  const activeFilter = useSelector((state) => state.projects.activeFilter);
  const [headRef, headVisible] = useReveal();

  const filterOptions = ["All", ...allTags];

  return (
    <section id="projects" className="section">
      <div className="container">
        <div ref={headRef} className="sectionHead">
          <span className={`eyebrow ${headVisible ? "isVisible" : ""}`} data-reveal="">
            <span className="idx">03</span> — ls projects/
          </span>
          <h2 data-reveal="" className={headVisible ? "isVisible" : ""}>
            Things I&apos;ve built.
          </h2>
          <p className="lead" style={{ marginTop: "1rem" }}>
            A mix of enterprise work and personal builds. Enterprise codebases stay private, so those
            cards show what I owned rather than a public link.
          </p>
        </div>

        <div className={styles.filterBar}>
          {filterOptions.map((opt) => (
            <button
              key={opt}
              type="button"
              className={`${styles.filterBtn} ${activeFilter === opt ? styles.filterBtnActive : ""}`}
              onClick={() => dispatch(setFilter(opt))}
              data-cursor="filter"
            >
              {opt}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {projects.map((project) => (
            <ProjectCard project={project} key={project.id} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProjectsSection;
