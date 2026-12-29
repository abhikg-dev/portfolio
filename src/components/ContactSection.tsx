"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { portfolioData } from "@/data/portfolio";
import { Icon } from "./Icon";
import { SectionHeader } from "./SectionHeader";
import styles from "./PortfolioSections.module.css";

/** Contact channel cards and one-click email copy button. */
export function ContactSection() {
  const { contact } = portfolioData;
  const [copyState, setCopyState] = useState<"idle" | "copied" | "fallback">("idle");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopyState("copied");
    } catch {
      setCopyState("fallback");
    }
    window.setTimeout(() => setCopyState("idle"), 2500);
  };

  return (
    <section id="contact" className={styles.section}>
      <SectionHeader num={contact.num} title={contact.title} />

      <div className={styles.contactGrid}>
        {contact.links.map((item) => (
          <a
            key={item.label}
            href={item.href}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noopener noreferrer" : undefined}
            className={`${styles.card} ${styles.cardHover} ${styles.contactCard}`}
          >
            <div className={styles.contactIconBox}>
              <Icon name={item.icon} size={22} />
            </div>
            <p className={styles.contactLabel}>{item.label}</p>
            <p className={styles.contactValue}>{item.value}</p>
          </a>
        ))}
      </div>

      <div className={styles.copyRow}>
        <button type="button" onClick={handleCopy} className={styles.copyBtn}>
          {copyState === "copied" ? (
            <>
              <Check size={15} aria-hidden="true" />
              <span>Copied to clipboard</span>
            </>
          ) : (
            <>
              <Copy size={15} aria-hidden="true" />
              <span>Copy email address</span>
            </>
          )}
        </button>
        {copyState === "fallback" && (
          <span className={styles.copyHint}>
            Select {contact.email} above to copy.
          </span>
        )}
      </div>
    </section>
  );
}
