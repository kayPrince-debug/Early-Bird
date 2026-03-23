"use client";

import { useEffect, useMemo, useState } from "react";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import { Container } from "@/components/Container/Container";
import { useLanguage } from "@/contexts/LanguageContext";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import styles from "./TestimonialsCarousel.module.css";

type Slide = {
  quote: string;
  name: string;
  role: string;
};

export function TestimonialsCarousel() {
  const { t, locale } = useLanguage();
  const reducedMotion = useReducedMotion();

  const slides: Slide[] = useMemo(
    () =>
      locale === "fr"
        ? [
            {
              quote:
                "Les enseignants écrivent des bilans que je comprends en deux minutes. C’est rare, et ça change tout.",
              name: "Claire Dumont",
              role: "Parent, 3e année",
            },
            {
              quote:
                "Mon fils parle enfin de l’école comme d’un lieu où il veut essayer, pas seulement réussir.",
              name: "Jonah Patel",
              role: "Parent, 6e année",
            },
            {
              quote:
                "Les visites sont honnêtes. On a vu une vraie journée, pas une scène montée pour le web.",
              name: "Elena Ruiz",
              role: "Parent, maternelle",
            },
            {
              quote:
                "Le rythme du matin est structuré sans être rigide. Nos trajets sont moins stressants.",
              name: "Marc Aubry",
              role: "Parent, 5e année",
            },
          ]
        : [
            {
              quote:
                "Teachers write updates I can understand in two minutes. That sounds small until you have tried the alternative.",
              name: "Claire Dumont",
              role: "Parent, Grade 3",
            },
            {
              quote:
                "My son finally talks about school as a place where he wants to try, not only a place where he has to succeed.",
              name: "Jonah Patel",
              role: "Parent, Grade 6",
            },
            {
              quote:
                "Tours felt candid. We saw a real day, not a staged set piece for the website.",
              name: "Elena Ruiz",
              role: "Parent, Kindergarten",
            },
            {
              quote:
                "The morning cadence is structured without feeling rigid. Our commute stress dropped noticeably.",
              name: "Marc Aubry",
              role: "Parent, Grade 5",
            },
          ],
    [locale]
  );

  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;
    const id = window.setInterval(() => {
      setIndex((value) => (value + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, [reducedMotion, slides.length]);

  const go = (next: number) => {
    const normalized = (next + slides.length) % slides.length;
    setIndex(normalized);
  };

  return (
    <section className={styles.section} aria-labelledby="testimonials-heading">
      <Container>
        <ScrollReveal variant="fadeUp">
          <div className={styles.header}>
            <h2 id="testimonials-heading" className="heading2">
              {t("testimonials.title")}
            </h2>
            <p className={`${styles.lede} bodyNarrow`}>{t("testimonials.lede")}</p>
          </div>
        </ScrollReveal>

        <div className={styles.stage}>
          <div className={styles.viewport} aria-live="polite">
            <div
              className={styles.track}
              style={{ transform: `translate3d(-${index * 100}%, 0, 0)` }}
            >
              {slides.map((slide) => (
                <figure key={slide.name + slide.quote} className={styles.slide}>
                  <blockquote className={styles.quote}>{slide.quote}</blockquote>
                  <figcaption className={styles.meta}>
                    <span className={styles.name}>{slide.name}</span>
                    <span className={styles.role}>{slide.role}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          <div className={styles.controls}>
            <button
              type="button"
              className={styles.arrow}
              aria-label="Previous testimonial"
              onClick={() => go(index - 1)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.arrowIcon}>
                <path
                  fill="currentColor"
                  d="M14.2 5.7 6.9 12l7.3 6.3 1.3-1.5L9.7 12l5.9-5.1z"
                />
              </svg>
            </button>

            <div className={styles.dots} role="tablist" aria-label="Testimonials">
              {slides.map((slide, dotIndex) => (
                <button
                  key={slide.name}
                  type="button"
                  role="tab"
                  aria-selected={dotIndex === index}
                  className={`${styles.dot} ${dotIndex === index ? styles.dotActive : ""}`}
                  onClick={() => go(dotIndex)}
                  aria-label={`Show testimonial ${dotIndex + 1}`}
                />
              ))}
            </div>

            <button
              type="button"
              className={styles.arrow}
              aria-label="Next testimonial"
              onClick={() => go(index + 1)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.arrowIcon}>
                <path
                  fill="currentColor"
                  d="M9.8 5.7 8.5 7.2 14.3 12l-5.8 4.8 1.3 1.5 7.3-6.3z"
                />
              </svg>
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
