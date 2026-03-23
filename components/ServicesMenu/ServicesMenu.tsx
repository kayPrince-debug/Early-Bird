"use client";

import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import { Container } from "@/components/Container/Container";
import { useLanguage } from "@/contexts/LanguageContext";
import { getMenuCategories } from "@/lib/menu";
import styles from "./ServicesMenu.module.css";

export function ServicesMenu() {
  const { locale, t } = useLanguage();
  const categories = getMenuCategories(locale);

  return (
    <section className={styles.section} aria-labelledby="services-menu-heading">
      <Container>
        <ScrollReveal variant="fadeUp">
          <div className={styles.intro}>
            <p className={styles.kicker}>{t("stats.kicker")}</p>
            <h1 id="services-menu-heading" className="heading1">
              {t("servicesPage.title")}
            </h1>
            <p className={`${styles.lede} bodyNarrow`}>{t("servicesPage.lede")}</p>
          </div>
        </ScrollReveal>

        <ScrollReveal variant="fadeUp" staggerIndex={1}>
          <aside className={styles.note} aria-label={t("servicesPage.note.title")}>
            <p className={styles.noteTitle}>{t("servicesPage.note.title")}</p>
            <p className={styles.noteBody}>{t("servicesPage.note.body")}</p>
          </aside>
        </ScrollReveal>

        <div className={styles.stack}>
          {categories.map((category, categoryIndex) => (
            <ScrollReveal
              key={category.id}
              variant="fadeUp"
              staggerIndex={categoryIndex}
            >
              <section className={styles.category} aria-labelledby={`cat-${category.id}`}>
                <div className={styles.categoryHeader}>
                  <h3 id={`cat-${category.id}`} className={styles.categoryTitle}>
                    {category.title}
                  </h3>
                  <span className={styles.rule} aria-hidden="true" />
                </div>

                <div className={styles.items}>
                  {category.items.map((item, itemIndex) => (
                    <article
                      key={item.name}
                      className={styles.item}
                      style={{ transitionDelay: `${itemIndex * 40}ms` }}
                    >
                      <div className={styles.itemTop}>
                        <h4 className={styles.itemName}>{item.name}</h4>
                        <p className={styles.price}>{item.price}</p>
                      </div>
                      <p className={styles.itemDesc}>{item.description}</p>
                    </article>
                  ))}
                </div>
              </section>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
