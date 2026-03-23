"use client";

import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";
import styles from "./NotFoundContent.module.css";

export function NotFoundContent() {
  const { t } = useLanguage();

  return (
    <div className={styles.root}>
      <div className="container">
        <p className={styles.kicker}>404</p>
        <h1 className="heading1">{t("notFound.title")}</h1>
        <p className={styles.body}>{t("notFound.body")}</p>
        <Link className={styles.link} href="/">
          {t("notFound.home")}
        </Link>
      </div>
    </div>
  );
}
