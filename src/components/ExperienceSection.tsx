import { portfolioData } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";
import styles from "./PortfolioSections.module.css";

/** Vertical career timeline detailing engineering impact at PaperBill. */
export function ExperienceSection() {
  const { experience } = portfolioData;

  return (
    <section id="experience" className={styles.section}>
      <SectionHeader num={experience.num} title={experience.title} />

      <div className={styles.timeline}>
        {experience.roles.map((role) => (
          <article
            key={`${role.company}-${role.role}`}
            className={styles.timelineItem}
          >
            <span className={styles.timelineDot} aria-hidden="true" />
            <div className={`${styles.card} ${styles.expCard}`}>
              <div className={styles.expHeader}>
                <div>
                  <h3 className={styles.expCompany}>{role.company}</h3>
                  <p className={styles.expRole}>{role.role}</p>
                </div>

                <div className={styles.expRight}>
                  <p className={styles.expPeriod}>{role.period}</p>
                  <p className={styles.expMeta}>{role.location}</p>
                </div>
              </div>

              {role.bullets.length > 0 && (
                <ul className={styles.bulletList}>
                  {role.bullets.map((bullet) => (
                    <li key={bullet} className={styles.bulletItem}>
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}

              <div className={styles.tagRow}>
                {role.tags.map((tag) => (
                  <span key={tag} className={styles.tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
