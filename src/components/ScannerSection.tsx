import { portfolioData } from "@/data/portfolio";
import { Icon } from "./Icon";
import { SectionHeader } from "./SectionHeader";
import styles from "./PortfolioSections.module.css";

/** Four-step Gemini AI + SAP PDF bill scanning workflow. */
export function ScannerSection() {
  const { scanner } = portfolioData;

  return (
    <section id="scanner" className={styles.section}>
      <SectionHeader
        num={scanner.num}
        title={scanner.title}
        subtitle={scanner.subtitle}
      />

      <div className={styles.scannerGrid}>
        {scanner.steps.map((step) => (
          <article key={step.step} className={`${styles.card} ${styles.cardHover}`}>
            <div className={styles.stepTop}>
              <span className={styles.stepNum}>STEP {step.step}</span>
              <div className={styles.iconBadge}>
                <Icon name={step.icon} size={18} />
              </div>
            </div>
            <h3 className={styles.stepTitle}>{step.title}</h3>
            <p className={styles.stepDesc}>{step.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
