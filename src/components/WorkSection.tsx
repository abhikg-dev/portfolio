import { portfolioData } from "@/data/portfolio";
import { Icon } from "./Icon";
import { SectionHeader } from "./SectionHeader";
import styles from "./PortfolioSections.module.css";

/** Selected PaperBill product engineering deliverables in a clean 3-column card grid. */
export function WorkSection() {
  const { work } = portfolioData;

  return (
    <section id="work" className={styles.section}>
      <SectionHeader num={work.num} title={work.title} subtitle={work.subtitle} />

      <div className={styles.threeGrid}>
        {work.items.map((item) => (
          <article
            key={item.title}
            className={`${styles.card} ${styles.cardHover} ${styles.featureCard}`}
          >
            <div className={styles.cardHeader}>
              <div className={styles.iconBadge}>
                <Icon name={item.icon} size={18} />
              </div>
              <div className={styles.cardTitleGroup}>
                <h3 className={styles.cardTitle}>{item.title}</h3>
              </div>
            </div>

            <p className={styles.cardDesc}>{item.description}</p>

            <ul className={styles.highlightsList}>
              {item.highlights.map((point) => (
                <li key={point} className={styles.highlightItem}>
                  {point}
                </li>
              ))}
            </ul>

            <div className={styles.tagRow}>
              {item.tags.map((tag) => (
                <span key={tag} className={styles.tag}>
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
