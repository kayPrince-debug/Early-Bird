"use client";

import { Container } from "@/components/Container/Container";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import { ContactForm } from "@/components/ContactForm/ContactForm";
import { FAQAccordion } from "@/components/FAQAccordion/FAQAccordion";
import { useLanguage } from "@/contexts/LanguageContext";
import styles from "./ContactPageContent.module.css";

export function ContactPageContent() {
  const { t } = useLanguage();

  return (
    <div className={styles.root}>
      <section className={styles.heroBand} aria-labelledby="contact-heading">
        <Container>
          <ScrollReveal variant="fadeUp">
            <h1 id="contact-heading" className="heading1">
              {t("contactPage.title")}
            </h1>
            <p className={`${styles.lede} bodyNarrow`}>{t("contactPage.lede")}</p>
          </ScrollReveal>
        </Container>
      </section>

      <section className={styles.section} aria-labelledby="faq-heading">
        <Container>
          <div className={styles.split}>
            <div className={styles.formCol}>
              <ContactForm />
            </div>
            <div className={styles.faq}>
              <ScrollReveal variant="fadeLeft">
                <h2 id="faq-heading" className="heading2">
                  {t("contactPage.faq.title")}
                </h2>
              </ScrollReveal>
              <FAQAccordion />
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
