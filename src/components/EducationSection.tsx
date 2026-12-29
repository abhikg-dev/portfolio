import { portfolioData } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";
import styles from "./PortfolioSections.module.css";

/** Education credentials. */
export function EducationSection() {
  const { education } = portfolioData;

  return (
    <section id="education" className={styles.section}>
      <SectionHeader num={education.num} title={education.title} />

      <div className={styles.eduGrid}>
        {education.degrees.map((edu) => (
          <article key={edu.degree} className={`${styles.card} ${styles.cardHover}`}>
            <div className={styles.eduTop}>
              <h3 className={styles.eduDegree}>{edu.degree}</h3>
              <span className={styles.eduPeriod}>{edu.period}</span>
            </div>
            <p className={styles.eduSchool}>{edu.institution}</p>
            <p className={styles.eduNote}>{edu.note}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
