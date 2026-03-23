"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import { Container } from "@/components/Container/Container";
import { useLanguage } from "@/contexts/LanguageContext";
import { useApplicationModal } from "@/contexts/ApplicationModalContext";
import { PrimaryButton } from "@/components/Button/PrimaryButton";
import styles from "./CTABanner.module.css";

export function CTABanner() {
  const { t } = useLanguage();
  const { openModal } = useApplicationModal();

  return (
    <section className={styles.section} aria-labelledby="cta-heading">
      <Container>
        <ScrollReveal variant="fadeUp">
          <div className={styles.card}>
            <div className={styles.copy}>
              <h2 id="cta-heading" className={styles.title}>
                {t("cta.title")}
              </h2>
              <p className={styles.body}>{t("cta.body")}</p>
            </div>
            <div className={styles.actions}>
              <PrimaryButton type="button" onClick={openModal}>
                {t("cta.primary")}
              </PrimaryButton>
              <Link href="/contact" className={styles.link}>
                {t("cta.secondary")}
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
