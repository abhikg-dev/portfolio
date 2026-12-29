import { portfolioData } from "@/data/portfolio";
import { Icon } from "./Icon";
import { SectionHeader } from "./SectionHeader";
import styles from "./PortfolioSections.module.css";

/** Categorized technical skills grid. */
export function SkillsSection() {
  const { skills } = portfolioData;

  return (
    <section id="skills" className={styles.section}>
      <SectionHeader num={skills.num} title={skills.title} />

      <div className={styles.skillsGrid}>
        {skills.groups.map((group) => (
          <article key={group.title} className={`${styles.card} ${styles.cardHover}`}>
            <div className={styles.skillHeader}>
              <div className={styles.iconBadge}>
                <Icon name={group.icon} size={18} />
              </div>
              <h3 className={styles.skillTitle}>{group.title}</h3>
            </div>

            <div className={styles.skillPills}>
              {group.items.map((item) => (
                <span key={item} className={styles.skillPill}>
                  {item}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
