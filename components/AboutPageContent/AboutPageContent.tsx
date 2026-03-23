"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import { Container } from "@/components/Container/Container";
import { useLanguage } from "@/contexts/LanguageContext";
import styles from "./AboutPageContent.module.css";

export function AboutPageContent() {
  const { t } = useLanguage();

  const team = [
    {
      name: t("aboutPage.team.p1.name"),
      role: t("aboutPage.team.p1.role"),
      bio: t("aboutPage.team.p1.bio"),
      image: "https://picsum.photos/seed/earlybird-team-1/900/1100",
      alt: "Portrait of the head of school in a bright office with student work on the wall",
    },
    {
      name: t("aboutPage.team.p2.name"),
      role: t("aboutPage.team.p2.role"),
      bio: t("aboutPage.team.p2.bio"),
      image: "https://picsum.photos/seed/earlybird-team-2/900/1100",
      alt: "Portrait of the director of student life speaking with students in a hallway",
    },
    {
      name: t("aboutPage.team.p3.name"),
      role: t("aboutPage.team.p3.role"),
      bio: t("aboutPage.team.p3.bio"),
      image: "https://picsum.photos/seed/earlybird-team-3/900/1100",
      alt: "Portrait of the admissions director greeting a family at the front desk",
    },
  ];

  return (
    <div className={styles.root}>
      <section className={styles.heroBand} aria-labelledby="about-page-title">
        <Container>
          <ScrollReveal variant="fadeUp">
            <div className={styles.hero}>
              <p className={styles.kicker}>{t("stats.kicker")}</p>
              <h1 id="about-page-title" className="heading1">
                {t("aboutPage.title")}
              </h1>
              <p className={`${styles.lede} bodyNarrow`}>{t("aboutPage.lede")}</p>
            </div>
          </ScrollReveal>
        </Container>
      </section>

      <section className={styles.section} aria-labelledby="mission-heading">
        <Container>
          <div className={styles.split}>
            <ScrollReveal variant="fadeRight">
              <div className={styles.frame}>
                <Image
                  src="https://picsum.photos/seed/earlybird-mission/1200/900"
                  alt="Faculty planning session with printed schedules spread across a large table"
                  width={1200}
                  height={900}
                  sizes="(max-width: 900px) 100vw, 50vw"
                  className={styles.image}
                />
              </div>
            </ScrollReveal>
            <div className={styles.copy}>
              <ScrollReveal variant="fadeLeft">
                <h2 id="mission-heading" className="heading2">
                  {t("aboutPage.mission.title")}
                </h2>
                <p className={styles.p}>{t("aboutPage.mission.body")}</p>
              </ScrollReveal>
              <ScrollReveal variant="fadeLeft" staggerIndex={1}>
                <h3 className="heading3">{t("aboutPage.vision.title")}</h3>
                <p className={styles.p}>{t("aboutPage.vision.body")}</p>
              </ScrollReveal>
            </div>
          </div>
        </Container>
      </section>

      <section className={styles.valuesSection} aria-labelledby="values-heading">
        <Container>
          <ScrollReveal variant="fadeUp">
            <h2 id="values-heading" className="heading2">
              {t("aboutPage.values.title")}
            </h2>
          </ScrollReveal>

          <div className={styles.values}>
            <ScrollReveal variant="scale" staggerIndex={0}>
              <article className={styles.valueCard}>
                <p className={styles.valueTitle}>{t("aboutPage.values.v1.title")}</p>
                <p className={styles.valueBody}>{t("aboutPage.values.v1.body")}</p>
              </article>
            </ScrollReveal>
            <ScrollReveal variant="scale" staggerIndex={1}>
              <article className={`${styles.valueCard} ${styles.valueCardOffset}`}>
                <p className={styles.valueTitle}>{t("aboutPage.values.v2.title")}</p>
                <p className={styles.valueBody}>{t("aboutPage.values.v2.body")}</p>
              </article>
            </ScrollReveal>
            <ScrollReveal variant="scale" staggerIndex={2}>
              <article className={styles.valueCard}>
                <p className={styles.valueTitle}>{t("aboutPage.values.v3.title")}</p>
                <p className={styles.valueBody}>{t("aboutPage.values.v3.body")}</p>
              </article>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      <section className={styles.teamSection} aria-labelledby="team-heading">
        <Container>
          <ScrollReveal variant="fadeUp">
            <h2 id="team-heading" className="heading2">
              {t("aboutPage.team.title")}
            </h2>
          </ScrollReveal>

          <div className={styles.teamGrid}>
            {team.map((member, index) => (
              <ScrollReveal key={member.name} variant="fadeUp" staggerIndex={index}>
                <article className={styles.member}>
                  <div className={styles.memberImage}>
                    <Image
                      src={member.image}
                      alt={member.alt}
                      width={900}
                      height={1100}
                      sizes="(max-width: 900px) 100vw, 33vw"
                      className={styles.image}
                    />
                  </div>
                  <div className={styles.memberMeta}>
                    <p className={styles.memberName}>{member.name}</p>
                    <p className={styles.memberRole}>{member.role}</p>
                    <p className={styles.memberBio}>{member.bio}</p>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
