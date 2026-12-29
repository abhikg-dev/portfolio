import { portfolioData } from "@/data/portfolio";
import styles from "./PortfolioSections.module.css";

/** Minimal monospace site footer. */
export function Footer() {
  return (
    <footer className={styles.footer}>
      <p>{portfolioData.footer.text}</p>
    </footer>
  );
}
