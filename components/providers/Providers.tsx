"use client";

import { ApplicationModalProvider } from "@/contexts/ApplicationModalContext";
import { LanguageProvider } from "@/contexts/LanguageContext";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <ApplicationModalProvider>{children}</ApplicationModalProvider>
    </LanguageProvider>
  );
}
