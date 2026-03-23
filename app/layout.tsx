import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import layoutStyles from "./layout.module.css";
import { Providers } from "@/components/providers/Providers";
import { SkipLink } from "@/components/SkipLink/SkipLink";
import { Navbar } from "@/components/Navbar/Navbar";
import { Footer } from "@/components/Footer/Footer";
import { ScrollToTop } from "@/components/ScrollToTop/ScrollToTop";
import { CookieConsent } from "@/components/CookieConsent/CookieConsent";
import { FixedSocial } from "@/components/FixedSocial/FixedSocial";
import { ApplyModal } from "@/components/ApplyModal/ApplyModal";

const heading = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-heading-family",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const body = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body-family",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const siteUrl = new URL("https://earlybird.school");

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: "Early Bird School",
    template: "%s | Early Bird School",
  },
  description:
    "Empowering students through academic excellence, character development, and a lifelong passion for learning.",
  openGraph: {
    title: "Early Bird School",
    description:
      "Empowering students through academic excellence, character development, and a lifelong passion for learning.",
    url: siteUrl,
    siteName: "Early Bird School",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Early Bird School",
    description:
      "Empowering students through academic excellence, character development, and a lifelong passion for learning.",
  },
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`}>
      <body className={layoutStyles.body}>
        <Providers>
          <SkipLink />
          <Navbar />
          <main id="main" className={layoutStyles.main}>
            {children}
          </main>
          <Footer />
          <ScrollToTop />
          <CookieConsent />
          <FixedSocial />
          <ApplyModal />
        </Providers>
      </body>
    </html>
  );
}
