import styles from "./SectionHeader.module.css";

interface SectionHeaderProps {
  num: string;
  title: string;
  subtitle?: string;
}

/** Numbered Cobalt-accented section header with a clean trailing hairline rule. */
export function SectionHeader({ num, title, subtitle }: SectionHeaderProps) {
  return (
    <div className={styles.wrap}>
      <div className={styles.row}>
        <span className={styles.num}>{num}</span>
        <h2 className={styles.title}>{title}</h2>
        <div className={styles.line} aria-hidden="true" />
      </div>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </div>
  );
}
