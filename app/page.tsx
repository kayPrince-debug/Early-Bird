import type { Metadata } from "next";
import pageStyles from "./page.module.css";
import { Hero } from "@/components/Hero/Hero";
import { FeaturedPrograms } from "@/components/FeaturedPrograms/FeaturedPrograms";
import { AboutPreview } from "@/components/AboutPreview/AboutPreview";
import { StatsSection } from "@/components/StatsSection/StatsSection";
import { TestimonialsCarousel } from "@/components/TestimonialsCarousel/TestimonialsCarousel";
import { CTABanner } from "@/components/CTABanner/CTABanner";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Discover Early Bird School: a vibrant K–8 experience with structured mornings, joyful discovery, and a community built for families who want clarity and craft.",
  openGraph: {
    title: "Early Bird School",
    description:
      "Discover Early Bird School: a vibrant K–8 experience with structured mornings, joyful discovery, and a community built for families who want clarity and craft.",
    url: "/",
  },
};

export default function Home() {
  return (
    <div className={pageStyles.root}>
      <Hero />
      <FeaturedPrograms />
      <AboutPreview />
      <StatsSection />
      <TestimonialsCarousel />
      <CTABanner />
    </div>
  );
}
