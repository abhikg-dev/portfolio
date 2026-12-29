import { ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Icon } from "./Icon";
import { SectionHeader } from "./SectionHeader";
import styles from "./PortfolioSections.module.css";

/** Personal projects grid featuring architecture highlights, stack tags, and GitHub links. */
export function ProjectsSection() {
  const { projects } = portfolioData;

  return (
    <section id="projects" className={styles.section}>
      <SectionHeader num={projects.num} title={projects.title} />

      <div className={styles.threeGrid}>
        {projects.items.map((project) => (
          <article
            key={project.title}
            className={`${styles.card} ${styles.cardHover} ${styles.featureCard}`}
          >
            <div className={styles.cardHeader}>
              <div className={styles.iconBadge}>
                <Icon name={project.icon} size={18} />
              </div>
              <div className={styles.cardTitleGroup}>
                <h3 className={styles.cardTitle}>{project.title}</h3>
                {project.status && (
                  <span className={styles.statusPill}>{project.status}</span>
                )}
              </div>
            </div>

            <p className={styles.cardDesc}>{project.description}</p>

            <ul className={styles.highlightsList}>
              {project.highlights.map((point) => (
                <li key={point} className={styles.highlightItem}>
                  {point}
                </li>
              ))}
            </ul>

            <div className={styles.projectFooter}>
              <div className={styles.tagRow}>
                {project.tags.map((tag) => (
                  <span key={tag} className={styles.tag}>
                    {tag}
                  </span>
                ))}
              </div>

              <div className={styles.projectLinks}>
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.projectLink}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
