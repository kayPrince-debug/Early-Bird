import type { Metadata } from "next";
import { ServicesMenu } from "@/components/ServicesMenu/ServicesMenu";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Review bundled programs, extended care, transportation options, and admissions services with transparent sample pricing.",
  openGraph: {
    title: "Services | Early Bird School",
    description:
      "Review bundled programs, extended care, transportation options, and admissions services with transparent sample pricing.",
    url: "/services",
  },
};

export default function ServicesPage() {
  return <ServicesMenu />;
}
