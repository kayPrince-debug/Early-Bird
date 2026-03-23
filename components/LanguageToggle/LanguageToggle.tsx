"use client";

import type { Locale } from "@/lib/i18n";
import { useLanguage } from "@/contexts/LanguageContext";
import styles from "./LanguageToggle.module.css";

export function LanguageToggle() {
  const { locale, setLocale, t } = useLanguage();

  const options: { value: Locale; label: string }[] = [
    { value: "en", label: t("language.en") },
    { value: "fr", label: t("language.fr") },
  ];

  return (
    <div className={styles.group} role="group" aria-label="Language">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          className={`${styles.pill} ${locale === option.value ? styles.active : ""}`}
          onClick={() => setLocale(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
