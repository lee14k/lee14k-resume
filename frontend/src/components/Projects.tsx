import { useState } from "react";
import { stickers } from "../assets/stickers";
import { projects } from "../content/projects";
import type { Project } from "../content/projects";
import styles from "./Projects.module.css";
import { Sticker } from "./Sticker";

const filters = [
  { id: "all", label: "All" },
  { id: "work", label: "Work" },
  { id: "side", label: "Side" },
] as const;

type FilterId = (typeof filters)[number]["id"];

const panels = projects.filter((project) => project.featured);
const rest = projects.filter((project) => !project.featured);

function Title({ project }: { project: Project }) {
  if (!project.links) return project.title;
  return (
    <a href={project.links[0].href} target="_blank" rel="noreferrer">
      {/* No-break space, so the arrow never wraps onto its own line. */}
      {`${project.title}\u00a0↗`}
    </a>
  );
}

/** The screenshot repeats the title's link, so it stays out of the tab order. */
function Shot({ project }: { project: Project }) {
  // Only the large panels are worth the cat's time.
  const cat = project.featured ? "shot" : undefined;
  if (!project.image) return null;
  const img = (
    <img src={project.image.src} alt={project.image.alt} width={1200} height={750} loading="lazy" />
  );
  if (!project.links) return <div className={styles.shot} data-cat={cat}>{img}</div>;
  return (
    <a
      className={styles.shot}
      href={project.links[0].href}
      target="_blank"
      rel="noreferrer"
      tabIndex={-1}
      data-cat={cat}
    >
      {img}
    </a>
  );
}

function Details({ project }: { project: Project }) {
  return (
    <>
      <p>{project.summary}</p>
      <div className={styles.tags}>
        {project.tags.map((tag) => (
          <span className="badge" key={tag}>
            {tag}
          </span>
        ))}
      </div>
      {project.links ? (
        <div className={styles.links}>
          {project.links.map((link) => (
            <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
              {link.label} ↗
            </a>
          ))}
        </div>
      ) : null}
    </>
  );
}

export function Projects() {
  const [active, setActive] = useState<FilterId>("all");
  const visible = active === "all" ? rest : rest.filter((p) => p.kind === active);

  return (
    <section className={`section ${styles.section}`} id="work">
      <div className="wrap">
        <div className={styles.header}>
          <div>
            <p className="section__eyebrow">Projects · selected</p>
            <h2 className="section__title">Trail maps, motel bookings, and Pokémon cards.</h2>
            <p className="section__lede">
              Some of this is client work, some is my day job, and some is side projects that got out of
              hand.
            </p>
          </div>
          <Sticker
            className={styles.sticker}
            src={stickers.computer}
            width={140}
            height={146}
            tilt={4}
            dot="orange"
          />
        </div>

        <div className={styles.panels}>
          {panels.map((project) => (
            <article
              key={project.id}
              id={`project-${project.id}`}
              className={styles.panel}
              data-ink={project.featured}
            >
              <div className={styles.panelBody}>
                {project.year ? <span className={styles.year}>{project.year}</span> : null}
                <h3>
                  <Title project={project} />
                </h3>
                <Details project={project} />
              </div>
              <Shot project={project} />
            </article>
          ))}
        </div>

        <div className={styles.moreHeader}>
          <h3>More projects</h3>
          <div className={styles.filters} role="group" aria-label="Filter more projects">
            {filters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                aria-pressed={active === filter.id}
                className={active === filter.id ? styles.filterActive : styles.filter}
                onClick={() => setActive(filter.id)}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.list}>
          {visible.map((project) => (
            <article key={project.id} id={`project-${project.id}`} className={styles.item}>
              <div className={styles.plate}>
                {project.figure ? (
                  <p className={styles.figure} aria-hidden="true">
                    <span data-text={project.figure.big}>{project.figure.big}</span>
                    {project.figure.small}
                  </p>
                ) : (
                  <Shot project={project} />
                )}
              </div>
              <div className={styles.body}>
                <h4>
                  <Title project={project} />
                </h4>
                {project.year ? <span className={styles.year}>{project.year}</span> : null}
                <Details project={project} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
