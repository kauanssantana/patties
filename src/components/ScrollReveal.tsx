"use client";

import React from "react";
import { MotionReveal, type MotionRevealDirection } from "./MotionPrimitives";

export type ScrollRevealDirection = MotionRevealDirection;

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  direction?: ScrollRevealDirection;
  className?: string;
  once?: boolean;
}

export function ScrollReveal({
  children,
  delay = 0,
  direction = "up",
  className = "",
  once = true,
}: ScrollRevealProps) {
  return (
    <MotionReveal
      delay={delay}
      direction={direction}
      className={className}
      once={once}
    >
      {children}
    </MotionReveal>
  );
}
