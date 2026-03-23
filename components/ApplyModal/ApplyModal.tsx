"use client";

import { useEffect } from "react";
import { useApplicationModal } from "@/contexts/ApplicationModalContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { PrimaryButton } from "@/components/Button/PrimaryButton";
import styles from "./ApplyModal.module.css";

export function ApplyModal() {
  const { open, closeModal, phase } = useApplicationModal();
  const { t } = useLanguage();

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  if (!open && phase === "idle") {
    return null;
  }

  const leaving = phase === "leaving";

  return (
    <div
      className={styles.root}
      role="dialog"
      aria-modal="true"
      aria-labelledby="apply-modal-title"
    >
      <button
        type="button"
        className={`${styles.backdrop} ${leaving ? styles.backdropOut : styles.backdropIn}`}
        aria-label={t("modal.apply.secondary")}
        onClick={closeModal}
      />

      <div
        className={`${styles.panel} ${leaving ? styles.panelOut : styles.panelIn}`}
      >
        <div className={styles.header}>
          <h2 id="apply-modal-title" className={styles.title}>
            {t("modal.apply.title")}
          </h2>
          <button
            type="button"
            className={styles.close}
            onClick={closeModal}
            aria-label={t("modal.apply.secondary")}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.closeIcon}>
              <path
                fill="currentColor"
                d="M6.3 5.1 5.1 6.3 10.8 12l-5.7 5.7 1.2 1.2 5.7-5.7 5.7 5.7 1.2-1.2-5.7-5.7 5.7-5.7-1.2-1.2-5.7 5.7-5.7-5.7z"
              />
            </svg>
          </button>
        </div>

        <p className={styles.body}>{t("modal.apply.body")}</p>
        <p className={styles.note}>{t("modal.apply.note")}</p>

        <div className={styles.actions}>
          <PrimaryButton
            type="button"
            onClick={() => {
              window.open(
                "https://example.com/admissions-portal",
                "_blank",
                "noopener,noreferrer"
              );
            }}
          >
            {t("modal.apply.primary")}
          </PrimaryButton>
          <button type="button" className={styles.secondary} onClick={closeModal}>
            {t("modal.apply.secondary")}
          </button>
        </div>
      </div>
    </div>
  );
}
