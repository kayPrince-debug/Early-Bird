import type { Metadata } from "next";
import { ContactPageContent } from "@/components/ContactPageContent/ContactPageContent";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach admissions with your timeline and questions. We reply within one business day with clear next steps.",
  openGraph: {
    title: "Contact | Early Bird School",
    description:
      "Reach admissions with your timeline and questions. We reply within one business day with clear next steps.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return <ContactPageContent />;
}
