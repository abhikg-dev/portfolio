import { portfolioData } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";
import styles from "./PortfolioSections.module.css";

/** Narrative overview paired with core engineering focus tags. */
export function AboutSection() {
  const { about } = portfolioData;

  return (
    <section id="about" className={styles.section}>
      <SectionHeader num={about.num} title={about.title} />

      <div className={styles.aboutContent}>
        {about.paragraphs.map((paragraph) => (
          <p key={paragraph} className={styles.aboutText}>
            {paragraph}
          </p>
        ))}

        <p className={styles.focusLabel}>{about.focusLabel}</p>
        <div className={styles.chipRow}>
          {about.focusTags.map((tag) => (
            <span key={tag} className={styles.outlineChip}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
