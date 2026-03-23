"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import { Container } from "@/components/Container/Container";
import { useLanguage } from "@/contexts/LanguageContext";
import styles from "./AboutPreview.module.css";

export function AboutPreview() {
  const { t } = useLanguage();

  return (
    <section className={styles.section} aria-labelledby="about-heading">
      <Container>
        <div className={styles.grid}>
          <ScrollReveal variant="fadeRight" className={styles.visual}>
            <div className={styles.frame}>
              <Image
                src="https://picsum.photos/seed/earlybird-students/900/1100"
                alt="Students collaborating during a morning studio block with notebooks and materials on a shared table"
                width={900}
                height={1100}
                sizes="(max-width: 900px) 100vw, 45vw"
                className={styles.image}
                priority={false}
              />
              <div className={styles.stamp} aria-hidden="true">
                <span className={styles.stampText}>K–8</span>
              </div>
            </div>
          </ScrollReveal>

          <div className={styles.copy}>
            <ScrollReveal variant="fadeLeft">
              <p className={styles.kicker}>{t("stats.kicker")}</p>
              <h2 id="about-heading" className="heading2">
                {t("about.title")}
              </h2>
            </ScrollReveal>
            <ScrollReveal variant="fadeLeft" staggerIndex={1}>
              <p className={styles.p}>{t("about.body1")}</p>
            </ScrollReveal>
            <ScrollReveal variant="fadeLeft" staggerIndex={2}>
              <p className={styles.p}>{t("about.body2")}</p>
            </ScrollReveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
