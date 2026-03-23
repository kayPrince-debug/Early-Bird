"use client";

import { useMemo, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import styles from "./ContactForm.module.css";

export function ContactForm() {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [child, setChild] = useState("");
  const [message, setMessage] = useState("");
  const [ready, setReady] = useState(false);

  const mailto = useMemo(() => {
    const subject = encodeURIComponent(
      `Admissions inquiry from ${name.trim() || "a family"}`
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nChild: ${child}\n\n${message}`
    );
    return `mailto:hello@earlybird.school?subject=${subject}&body=${body}`;
  }, [name, email, phone, child, message]);

  return (
    <ScrollReveal variant="fadeUp">
      <form
        className={styles.form}
        onSubmit={(event) => {
          event.preventDefault();
          setReady(true);
        }}
        noValidate
      >
        <div className={styles.field}>
          <label className={styles.label} htmlFor="contact-name">
            {t("contactPage.form.name")}
          </label>
          <input
            id="contact-name"
            className={styles.input}
            name="name"
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
        </div>

        <div className={styles.row}>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="contact-email">
              {t("contactPage.form.email")}
            </label>
            <input
              id="contact-email"
              className={styles.input}
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="contact-phone">
              {t("contactPage.form.phone")}
            </label>
            <input
              id="contact-phone"
              className={styles.input}
              name="phone"
              type="tel"
              autoComplete="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
            />
          </div>
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="contact-child">
            {t("contactPage.form.child")}
          </label>
          <input
            id="contact-child"
            className={styles.input}
            name="child"
            value={child}
            onChange={(event) => setChild(event.target.value)}
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="contact-message">
            {t("contactPage.form.message")}
          </label>
          <textarea
            id="contact-message"
            className={styles.textarea}
            name="message"
            rows={6}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
          />
        </div>

        <div className={styles.actions}>
          <button type="submit" className={styles.submit}>
            {t("contactPage.form.submit")}
          </button>
        </div>

        {ready ? (
          <div className={styles.success} role="status">
            <p className={styles.successText}>{t("contactPage.form.success")}</p>
            <a className={styles.mailto} href={mailto}>
              {t("contactPage.form.openMail")}
            </a>
          </div>
        ) : null}
      </form>
    </ScrollReveal>
  );
}
