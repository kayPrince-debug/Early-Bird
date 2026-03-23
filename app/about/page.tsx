import type { Metadata } from "next";
import { AboutPageContent } from "@/components/AboutPageContent/AboutPageContent";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn how Early Bird School balances clarity, craft, and courage across classrooms, rituals, and family communication.",
  openGraph: {
    title: "About | Early Bird School",
    description:
      "Learn how Early Bird School balances clarity, craft, and courage across classrooms, rituals, and family communication.",
    url: "/about",
  },
};

export default function AboutPage() {
  return <AboutPageContent />;
}
