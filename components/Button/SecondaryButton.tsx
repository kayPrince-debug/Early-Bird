"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";
import styles from "./Button.module.css";

type SecondaryButtonProps = {
  children: ReactNode;
  className?: string;
} & ButtonHTMLAttributes<HTMLButtonElement>;

export function SecondaryButton({
  children,
  className = "",
  type = "button",
  ...rest
}: SecondaryButtonProps) {
  return (
    <button
      type={type}
      className={`${styles.secondary} ${className}`.trim()}
      {...rest}
    >
      {children}
    </button>
  );
}
