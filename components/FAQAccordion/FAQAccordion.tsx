"use client";

import { useId, useState } from "react";
import { messages } from "@/lib/i18n";
import { useLanguage } from "@/contexts/LanguageContext";
import styles from "./FAQAccordion.module.css";

type MessageKey = keyof typeof messages.en;

type Item = {
  q: MessageKey;
  a: MessageKey;
};

const items: Item[] = [
  { q: "contactPage.faq.q1", a: "contactPage.faq.a1" },
  { q: "contactPage.faq.q2", a: "contactPage.faq.a2" },
  { q: "contactPage.faq.q3", a: "contactPage.faq.a3" },
];

export function FAQAccordion() {
  const { t } = useLanguage();
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className={styles.root}>
      {items.map((item, index) => {
        const open = openIndex === index;
        const headerId = `${baseId}-h-${index}`;
        const panelId = `${baseId}-p-${index}`;

        return (
          <div key={item.q} className={styles.item}>
            <h3 className={styles.question}>
              <button
                type="button"
                id={headerId}
                className={styles.trigger}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? null : index)}
              >
                <span className={styles.triggerText}>{t(item.q)}</span>
                <span className={`${styles.chevron} ${open ? styles.chevronOpen : ""}`} aria-hidden="true">
                  <svg viewBox="0 0 24 24" className={styles.chevronIcon}>
                    <path
                      fill="currentColor"
                      d="M6.7 9.7 12 15l5.3-5.3 1.4 1.4L12 17.8 5.3 11.1z"
                    />
                  </svg>
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={headerId}
              className={`${styles.panel} ${open ? styles.panelOpen : ""}`}
            >
              <div className={styles.panelInner}>
                <p className={styles.answer}>{t(item.a)}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
