"use client";

import { useEffect, useRef, useState } from "react";
import { useCountUp } from "@/hooks/useCountUp";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import { Container } from "@/components/Container/Container";
import { useLanguage } from "@/contexts/LanguageContext";
import styles from "./StatsSection.module.css";

type Stat = {
  target: number;
  suffix: string;
  labelKey:
    | "about.stat1.label"
    | "about.stat2.label"
    | "about.stat3.label"
    | "about.stat4.label";
};

const stats: Stat[] = [
  { target: 18, suffix: "", labelKey: "about.stat1.label" },
  { target: 96, suffix: "%", labelKey: "about.stat2.label" },
  { target: 12, suffix: "", labelKey: "about.stat3.label" },
  { target: 42, suffix: "%", labelKey: "about.stat4.label" },
];

function StatCard({
  target,
  suffix,
  label,
  active,
}: {
  target: number;
  suffix: string;
  label: string;
  active: boolean;
}) {
  const value = useCountUp(target, active, 2000);
  return (
    <div className={styles.stat}>
      <p className={styles.number} aria-live="polite">
        <span>{value}</span>
        <span>{suffix}</span>
      </p>
      <p className={styles.label}>{label}</p>
    </div>
  );
}

export function StatsSection() {
  const { t } = useLanguage();
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      return;
    }

    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion]);

  const countersActive = reducedMotion || active;

  return (
    <section ref={sectionRef} className={styles.section} aria-label={t("stats.title")}>
      <Container>
        <ScrollReveal variant="fadeUp">
          <div className={styles.header}>
            <p className={styles.kicker}>{t("stats.kicker")}</p>
            <h2 className="heading2">{t("stats.title")}</h2>
          </div>
        </ScrollReveal>

        <div className={styles.grid}>
          {stats.map((item, index) => (
            <ScrollReveal key={item.labelKey} variant="scale" staggerIndex={index}>
              <StatCard
                target={item.target}
                suffix={item.suffix}
                label={t(item.labelKey)}
                active={countersActive}
              />
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
