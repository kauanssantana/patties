"use client";

import React, { useEffect, useRef, useState } from "react";

export type ScrollRevealDirection = "up" | "left" | "right" | "scale";

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  direction?: ScrollRevealDirection;
  className?: string;
  once?: boolean;
}

const HIDDEN_STATE_CLASSES: Record<ScrollRevealDirection, string> = {
  up: "opacity-0 translate-y-6",
  left: "opacity-0 -translate-x-6",
  right: "opacity-0 translate-x-6",
  scale: "opacity-0 scale-[0.94]",
};

const VISIBLE_STATE_CLASS =
  "opacity-100 translate-x-0 translate-y-0 scale-100";

export function ScrollReveal({
  children,
  delay = 0,
  direction = "up",
  className = "",
  once = true,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (mediaQuery.matches) {
      setPrefersReducedMotion(true);
      setIsVisible(true);
      return;
    }

    const handleMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setPrefersReducedMotion(true);
        setIsVisible(true);
      }
    };

    mediaQuery.addEventListener("change", handleMotionChange);

    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return () => mediaQuery.removeEventListener("change", handleMotionChange);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            if (once) {
              observer.unobserve(entry.target);
            }
          } else if (!once) {
            setIsVisible(false);
          }
        }
      },
      {
        threshold: 0.06,
        rootMargin: "0px",
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      mediaQuery.removeEventListener("change", handleMotionChange);
    };
  }, [once]);

  const stateClass = isVisible
    ? VISIBLE_STATE_CLASS
    : HIDDEN_STATE_CLASSES[direction];

  return (
    <div
      ref={ref}
      className={`scroll-reveal ${stateClass} ${className}`}
      style={
        prefersReducedMotion
          ? undefined
          : {
              transitionProperty: "opacity, transform",
              transitionDuration: "650ms",
              transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
              transitionDelay: isVisible ? `${delay}ms` : "0ms",
            }
      }
    >
      {children}
    </div>
  );
}
