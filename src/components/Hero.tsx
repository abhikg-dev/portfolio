import { ArrowRight, Download, Mail, MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { ReceiptBarcode } from "./Artwork";
import styles from "./Hero.module.css";

/** Two-column Cobalt blueprint hero pairing Abhishek's intro with a sleek PaperBill Ledger card. */
export function Hero() {
  const { hero } = portfolioData;

  return (
    <section className={styles.hero} aria-label="Introduction">
      <div className={styles.intro}>
        <div className={styles.badge}>
          <span className={styles.badgeDot} aria-hidden="true" />
          <span>{hero.badge}</span>
        </div>

        <h1 className={styles.name}>
          {hero.greeting}{" "}
          <span className={styles.nameAccent}>{hero.name}</span>
        </h1>

        <p className={styles.subtitle}>{hero.subtitle}</p>

        <p className={styles.location}>
          <MapPin size={16} aria-hidden="true" />
          <span>{hero.location}</span>
        </p>

        <div className={styles.actions}>
          <a href={hero.primaryCta.href} className={styles.primaryBtn}>
            <span>{hero.primaryCta.label}</span>
            <ArrowRight size={16} aria-hidden="true" />
          </a>
          <a href={hero.secondaryCta.href} className={styles.secondaryBtn}>
            <Mail size={16} aria-hidden="true" />
            <span>{hero.secondaryCta.label}</span>
          </a>
          <a href={hero.resume.href} download className={styles.secondaryBtn}>
            <Download size={16} aria-hidden="true" />
            <span>{hero.resume.label}</span>
          </a>
        </div>
      </div>

      <aside className={styles.ledgerCard} aria-label="PaperBill systems summary">
        <div className={styles.ledgerHeader}>
          <span className={styles.ledgerTitle}>{hero.ledger.header}</span>
          <span className={styles.ledgerStatus}>{hero.ledger.status}</span>
        </div>

        <div className={styles.ledgerBody}>
          {hero.ledger.rows.map((row) => (
            <div key={row.label} className={styles.ledgerRow}>
              <span className={styles.ledgerLabel}>{row.label}</span>
              <span className={styles.ledgerValue}>{row.value}</span>
            </div>
          ))}
        </div>

        <div className={styles.ledgerFooter}>
          <ReceiptBarcode className={styles.barcode} />
          <span className={styles.ledgerId}>{hero.ledger.footerId}</span>
        </div>
      </aside>
    </section>
  );
}
