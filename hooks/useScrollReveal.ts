"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "./useReducedMotion";

type Options = {
  threshold?: number;
  rootMargin?: string;
};

export function useScrollReveal(options: Options = {}) {
  const { threshold = 0.12, rootMargin = "0px 0px -8% 0px" } = options;
  const ref = useRef<HTMLDivElement | null>(null);
  const [internalVisible, setInternalVisible] = useState(false);
  const reducedMotion = useReducedMotion();
  const visible = reducedMotion || internalVisible;

  const onIntersect = useCallback(
    (entry: IntersectionObserverEntry) => {
      if (entry.isIntersecting) {
        setInternalVisible(true);
      }
    },
    []
  );

  useEffect(() => {
    if (reducedMotion) {
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            onIntersect(entry);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [onIntersect, reducedMotion, threshold, rootMargin]);

  return { ref, visible };
}
