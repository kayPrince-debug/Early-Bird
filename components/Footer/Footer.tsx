"use client";

import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";
import styles from "./Footer.module.css";

const socials = [
  {
    href: "https://wa.me/15035550148",
    labelKey: "social.whatsapp" as const,
    icon: "whatsapp",
  },
  {
    href: "https://www.instagram.com/",
    labelKey: "social.instagram" as const,
    icon: "instagram",
  },
  {
    href: "https://www.tiktok.com/",
    labelKey: "social.tiktok" as const,
    icon: "tiktok",
  },
  {
    href: "https://www.snapchat.com/",
    labelKey: "social.snapchat" as const,
    icon: "snapchat",
  },
];

function SocialIcon({ name }: { name: string }) {
  if (name === "whatsapp") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.svg}>
        <path
          fill="currentColor"
          d="M20.5 12.2c0 4.3-3.5 7.8-7.8 7.8-1.4 0-2.7-.4-3.8-1.1L3.5 21l1.2-4.9c-.8-1.2-1.3-2.6-1.3-4.1 0-4.3 3.5-7.8 7.8-7.8 4.4 0 7.8 3.5 7.8 7.8zM12 4.5c-4.2 0-7.6 3.4-7.6 7.6 0 1.5.4 2.9 1.2 4.1l-.8 3.2 3.3-.9c1.1.6 2.3 1 3.6 1 4.2 0 7.6-3.4 7.6-7.6 0-4.2-3.4-7.6-7.6-7.6z"
        />
      </svg>
    );
  }
  if (name === "instagram") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.svg}>
        <path
          fill="currentColor"
          d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm0 2a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H7zm5 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zm5.25-3.25a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"
        />
      </svg>
    );
  }
  if (name === "tiktok") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.svg}>
        <path
          fill="currentColor"
          d="M16.6 5.8c.9 1 2.1 1.7 3.4 1.9v3.1a7.2 7.2 0 0 1-3.4-.9v6.4a5.6 5.6 0 1 1-5.6-5.6c.2 0 .4 0 .6.1v3.3a2.4 2.4 0 1 0 1.7 2.3V3h3.3z"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.svg}>
      <path
        fill="currentColor"
        d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm7 15.2c2.4 0 4.3-1.9 4.3-4.2 0-2.4-1.9-4.3-4.3-4.3-2.3 0-4.2 1.9-4.2 4.3 0 2.3 1.9 4.2 4.2 4.2zm0-2c-1.2 0-2.2-1-2.2-2.2 0-1.2 1-2.2 2.2-2.2 1.2 0 2.2 1 2.2 2.2 0 1.2-1 2.2-2.2 2.2z"
      />
    </svg>
  );
}

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div id="privacy" className={styles.anchor} />
        <div id="terms" className={styles.anchor} />
        <div className={styles.grid}>
          <div className={styles.brandBlock}>
            <p className={styles.brand}>{t("brand.name")}</p>
            <p className={styles.tag}>{t("footer.tagline")}</p>
          </div>

          <div>
            <p className={styles.label}>{t("footer.visit")}</p>
            <p className={styles.line}>{t("footer.address")}</p>
            <p className={styles.line}>{t("footer.hours")}</p>
            <p className={styles.line}>{t("footer.phone")}</p>
            <p className={styles.line}>{t("footer.email")}</p>
          </div>

          <div>
            <p className={styles.label}>{t("nav.home")}</p>
            <ul className={styles.list}>
              <li>
                <Link className={styles.footerLink} href="/about">
                  {t("nav.about")}
                </Link>
              </li>
              <li>
                <Link className={styles.footerLink} href="/services">
                  {t("nav.services")}
                </Link>
              </li>
              <li>
                <Link className={styles.footerLink} href="/contact">
                  {t("nav.contact")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className={styles.label}>{t("footer.privacy")}</p>
            <ul className={styles.list}>
              <li>
                <a className={styles.footerLink} href="#privacy">
                  {t("footer.privacy")}
                </a>
              </li>
              <li>
                <a className={styles.footerLink} href="#terms">
                  {t("footer.terms")}
                </a>
              </li>
            </ul>
            <div className={styles.socials}>
              {socials.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={styles.social}
                  aria-label={t(item.labelKey)}
                  target="_blank"
                  rel="noreferrer"
                >
                  <SocialIcon name={item.icon} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copy}>
            {year} {t("brand.name")}. {t("footer.rights")}
          </p>
        </div>
      </div>
    </footer>
  );
}
