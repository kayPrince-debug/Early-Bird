"use client";

import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import { Container } from "@/components/Container/Container";
import { useLanguage } from "@/contexts/LanguageContext";
import styles from "./FeaturedPrograms.module.css";

export function FeaturedPrograms() {
  const { t } = useLanguage();

  const cards = [
    {
      title: t("featured.card1.title"),
      body: t("featured.card1.body"),
      tone: "a" as const,
    },
    {
      title: t("featured.card2.title"),
      body: t("featured.card2.body"),
      tone: "b" as const,
    },
    {
      title: t("featured.card3.title"),
      body: t("featured.card3.body"),
      tone: "c" as const,
    },
  ];

  return (
    <section className={styles.section} aria-labelledby="featured-heading">
      <Container>
        <ScrollReveal variant="fadeUp">
          <div className={styles.header}>
            <p className={styles.kicker}>{t("stats.kicker")}</p>
            <h2 id="featured-heading" className="heading2">
              {t("featured.title")}
            </h2>
            <p className={`${styles.lede} bodyNarrow`}>{t("featured.lede")}</p>
          </div>
        </ScrollReveal>

        <div className={styles.grid}>
          {cards.map((card, index) => (
            <ScrollReveal
              key={card.title}
              variant="scale"
              staggerIndex={index}
              className={styles.cardWrap}
            >
              <article className={`${styles.card} ${styles[card.tone]}`}>
                <div className={styles.cardTop}>
                  <span className={styles.index} aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="heading3">{card.title}</h3>
                <p className={styles.body}>{card.body}</p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
