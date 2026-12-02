"use client";

import React, { useEffect, useRef } from "react";

interface ParallaxLayerProps {
  /** Fator sutil de paralaxe entre -0.2 e 0.25. */
  speed?: number;
  className?: string;
  children: React.ReactNode;
  /** Largura mínima da viewport em px para ativar o efeito (padrão: 640px). */
  minWidth?: number;
}

const MAX_TRAVEL_PX = 220;

export function ParallaxLayer({
  speed = 0.1,
  className = "",
  children,
  minWidth = 640,
}: ParallaxLayerProps) {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = layerRef.current;
    if (!element) return;

    const clampedSpeed = Math.max(-0.2, Math.min(0.25, speed));
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    let rafId = 0;

    const resetTransform = () => {
      element.style.transform = "";
      element.style.willChange = "auto";
    };

    const updatePosition = () => {
      rafId = 0;

      if (
        motionQuery.matches ||
        clampedSpeed === 0 ||
        window.innerWidth < minWidth
      ) {
        resetTransform();
        return;
      }

      const rect = element.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      if (rect.bottom < -300 || rect.top > viewportHeight + 300) {
        return;
      }

      const elementCenter = rect.top + rect.height / 2;
      const viewportCenter = viewportHeight / 2;
      const travelRange = viewportHeight / 2 + rect.height / 2;
      const rawProgress =
        travelRange > 0 ? (viewportCenter - elementCenter) / travelRange : 0;
      const progress = Math.max(-1, Math.min(1, rawProgress));
      const offset = progress * MAX_TRAVEL_PX * clampedSpeed;

      element.style.willChange = "transform";
      element.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`;
    };

    const scheduleUpdate = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updatePosition);
    };

    const handleMotionChange = () => {
      if (motionQuery.matches) {
        if (rafId !== 0) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
        resetTransform();
      } else {
        scheduleUpdate();
      }
    };

    updatePosition();

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      motionQuery.removeEventListener("change", handleMotionChange);
      resetTransform();
    };
  }, [speed, minWidth]);

  return (
    <div ref={layerRef} className={className}>
      {children}
    </div>
  );
}
