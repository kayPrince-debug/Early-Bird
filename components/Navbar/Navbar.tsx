"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useApplicationModal } from "@/contexts/ApplicationModalContext";
import { LanguageToggle } from "@/components/LanguageToggle/LanguageToggle";
import styles from "./Navbar.module.css";

const links = [
  { href: "/", key: "nav.home" as const },
  { href: "/about", key: "nav.about" as const },
  { href: "/services", key: "nav.services" as const },
  { href: "/contact", key: "nav.contact" as const },
];

export function Navbar() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const { openModal } = useApplicationModal();
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen((open) => !open);

  return (
    <header className={styles.bar}>
      <div className="container">
        <div className={styles.inner}>
          <Link href="/" className={styles.brand}>
            <span className={styles.brandName}>{t("brand.name")}</span>
            <span className={styles.brandTag}>{t("brand.tagline")}</span>
          </Link>

          <nav className={styles.nav} aria-label="Primary">
            {links.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`${styles.link} ${active ? styles.active : ""}`}
                >
                  {t(link.key)}
                </Link>
              );
            })}
          </nav>

          <div className={styles.actions}>
            <LanguageToggle />
            <div className={styles.apply}>
              <button
                type="button"
                className={styles.applyButton}
                onClick={openModal}
              >
                {t("nav.apply")}
              </button>
            </div>
          </div>

          <button
            type="button"
            className={styles.hamburger}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? t("nav.menuClose") : t("nav.menuOpen")}
            onClick={toggleMenu}
          >
            <span className={styles.iconLines}>
              <span
                className={`${styles.line} ${menuOpen ? styles.openTop : ""}`}
              />
              <span
                className={`${styles.line} ${menuOpen ? styles.openMid : ""}`}
              />
              <span
                className={`${styles.line} ${menuOpen ? styles.openBottom : ""}`}
              />
            </span>
          </button>
        </div>

        <div
          id="mobile-menu"
          className={`${styles.mobile} ${menuOpen ? styles.mobileOpen : ""}`}
        >
          <div className={styles.mobileInner}>
            <div className={styles.mobilePanel}>
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={styles.mobileLink}
                  onClick={() => setMenuOpen(false)}
                >
                  {t(link.key)}
                </Link>
              ))}
              <div className={styles.mobileRow}>
                <LanguageToggle />
                <button
                  type="button"
                  className={styles.applyButton}
                  onClick={() => {
                    setMenuOpen(false);
                    openModal();
                  }}
                >
                  {t("nav.apply")}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
