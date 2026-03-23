"use client";

import type { CSSProperties, ReactNode } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import styles from "./ScrollReveal.module.css";

export type ScrollRevealVariant = "fadeUp" | "fadeLeft" | "fadeRight" | "scale";

type ScrollRevealProps = {
  children: ReactNode;
  variant?: ScrollRevealVariant;
  className?: string;
  delayMs?: number;
  staggerIndex?: number;
};

export function ScrollReveal({
  children,
  variant = "fadeUp",
  className = "",
  delayMs = 0,
  staggerIndex = 0,
}: ScrollRevealProps) {
  const { ref, visible } = useScrollReveal();
  const stagger = staggerIndex * 120;
  const style: CSSProperties = {
    transitionDelay: `${delayMs + stagger}ms`,
  };

  return (
    <div
      ref={ref}
      className={`${styles.root} ${styles[variant]} ${visible ? styles.visible : ""} ${className}`.trim()}
      style={style}
    >
      {children}
    </div>
  );
}
