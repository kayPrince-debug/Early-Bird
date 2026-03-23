"use client";

import { useLanguage } from "@/contexts/LanguageContext";

export function SkipLink() {
  const { t } = useLanguage();
  return (
    <a href="#main" className="skipLink">
      {t("skip.content")}
    </a>
  );
}
