"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import styles from "./CookieConsent.module.css";

const STORAGE_KEY = "ebs-cookie-consent";

export function CookieConsent() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      const id = window.setTimeout(() => setVisible(true), 0);
      return () => window.clearTimeout(id);
    }
  }, []);

  const accept = () => {
    window.localStorage.setItem(STORAGE_KEY, "accepted");
    setVisible(false);
  };

  const decline = () => {
    window.localStorage.setItem(STORAGE_KEY, "declined");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className={styles.root} role="dialog" aria-live="polite" aria-label={t("cookie.title")}>
      <div className={styles.panel}>
        <div className={styles.copy}>
          <p className={styles.title}>{t("cookie.title")}</p>
          <p className={styles.body}>{t("cookie.body")}</p>
          <a className={styles.learn} href="#privacy">
            {t("cookie.learn")}
          </a>
        </div>
        <div className={styles.actions}>
          <button type="button" className={styles.accept} onClick={accept}>
            {t("cookie.accept")}
          </button>
          <button type="button" className={styles.decline} onClick={decline}>
            {t("cookie.decline")}
          </button>
        </div>
      </div>
    </div>
  );
}
