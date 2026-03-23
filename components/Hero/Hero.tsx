"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useApplicationModal } from "@/contexts/ApplicationModalContext";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { PrimaryButton } from "@/components/Button/PrimaryButton";
import { Container } from "@/components/Container/Container";
import styles from "./Hero.module.css";

export function Hero() {
  const { t } = useLanguage();
  const { openModal } = useApplicationModal();
  const reducedMotion = useReducedMotion();
  const [parallax, setParallax] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;

    const onScroll = () => {
      const y = window.scrollY;
      setParallax(y * 0.12);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [reducedMotion]);

  return (
    <section className={styles.shell} aria-label="Introduction">
      <div className={styles.media}>
        <div
          className={styles.bgParallax}
          style={{
            transform: `translate3d(0, ${reducedMotion ? 0 : parallax}px, 0)`,
          }}
        >
          <div
            className={`${styles.imageFrame} ${reducedMotion ? "" : styles.imageMotion}`}
          >
            <Image
              src="/images/hero-school.png"
              alt="Students and an educator in a bright elementary hallway with large windows, collaborative learning, and colorful displays"
              fill
              priority
              sizes="100vw"
              className={styles.heroImage}
            />
          </div>
        </div>
        <div className={styles.darkOverlay} aria-hidden="true" />
      </div>

      <Container>
        <div className={styles.content}>
          <div className={styles.layout}>
            <div>
              <p className={styles.kicker}>
                <span className={styles.dot} aria-hidden="true" />
                <span>{t("hero.kicker")}</span>
              </p>
              <h1 className={`${styles.title} ${styles.titleMotion}`}>
                {t("hero.title")}
              </h1>
              <p className={`${styles.subtitle} ${styles.subMotion}`}>
                {t("hero.subtitle")}
              </p>
              <div className={`${styles.actions} ${styles.ctaMotion}`}>
                <PrimaryButton type="button" onClick={openModal}>
                  {t("hero.primaryCta")}
                </PrimaryButton>
                <Link href="/services" className={styles.secondaryAsLink}>
                  {t("hero.secondaryCta")}
                </Link>
              </div>
            </div>

            <aside className={styles.sideCard}>
              <p className={styles.sideTitle}>{t("stats.title")}</p>
              <ul className={styles.sideList}>
                <li className={styles.sideItem}>
                  <span className={styles.badge} aria-hidden="true" />
                  <span>{t("featured.card1.title")}</span>
                </li>
                <li className={styles.sideItem}>
                  <span className={styles.badge} aria-hidden="true" />
                  <span>{t("featured.card2.title")}</span>
                </li>
                <li className={styles.sideItem}>
                  <span className={styles.badge} aria-hidden="true" />
                  <span>{t("featured.card3.title")}</span>
                </li>
              </ul>
            </aside>
          </div>
        </div>
      </Container>
    </section>
  );
}
