"use client";

import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";

export const PARALLAX_SPRING = { stiffness: 120, damping: 24 } as const;
export const TACTILE_SPRING = {
  type: "spring" as const,
  stiffness: 520,
  damping: 28,
};
export const GALLERY_CARD_SPRING = {
  type: "spring" as const,
  stiffness: 340,
  damping: 22,
};

function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [query]);

  return matches;
}

/* -------------------------------------------------------------------------- */
/* 1. Reveal de Entrada no Scroll (Substitui CSS manual por Framer Motion)    */
/* -------------------------------------------------------------------------- */

export type MotionRevealDirection = "up" | "left" | "right" | "scale";

interface MotionRevealProps {
  children: React.ReactNode;
  delay?: number;
  direction?: MotionRevealDirection;
  className?: string;
  once?: boolean;
}

const REVEAL_OFFSETS: Record<
  MotionRevealDirection,
  { x?: number; y?: number; scale?: number }
> = {
  up: { y: 22 },
  left: { x: -22 },
  right: { x: 22 },
  scale: { scale: 0.94 },
};

export function MotionReveal({
  children,
  delay = 0,
  direction = "up",
  className = "",
  once = true,
}: MotionRevealProps) {
  const prefersReduced = useReducedMotion();
  const offset = REVEAL_OFFSETS[direction];

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once, amount: 0.08 }}
      transition={{
        duration: 0.55,
        delay: delay / 1000,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Paralaxe em Camadas da Hero Section                                     */
/* -------------------------------------------------------------------------- */

const HeroProgressContext = createContext<MotionValue<number> | null>(null);

interface HeroParallaxRootProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
}

export function HeroParallaxRoot({
  id = "topo",
  className = "",
  children,
}: HeroParallaxRootProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, PARALLAX_SPRING);

  return (
    <HeroProgressContext.Provider value={smoothProgress}>
      <section ref={sectionRef} id={id} className={className}>
        {children}
      </section>
    </HeroProgressContext.Provider>
  );
}

function useHeroProgress(): MotionValue<number> {
  const ctx = useContext(HeroProgressContext);
  const { scrollYProgress } = useScroll();
  const fallback = useSpring(scrollYProgress, PARALLAX_SPRING);
  return ctx ?? fallback;
}

export function HeroBurgerParallax({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const prefersReduced = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const progress = useHeroProgress();
  const y = useTransform(progress, [0, 1], [0, isDesktop ? 36 : 18]);

  return (
    <motion.div
      style={prefersReduced ? undefined : { y }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function HeroStampParallax({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const prefersReduced = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const progress = useHeroProgress();
  const y = useTransform(progress, [0, 1], [0, isDesktop ? -52 : -26]);
  const rotate = useTransform(progress, [0, 1], [-12, 24]);

  return (
    <motion.div
      style={prefersReduced ? undefined : { y, rotate }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Galeria "Making Burgers Like Old Times!" — Paralaxe Alternado + Hover   */
/* -------------------------------------------------------------------------- */

const GalleryProgressContext = createContext<MotionValue<number> | null>(null);

export function GalleryParallaxGrid({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const gridRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: gridRef,
    offset: ["start end", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, PARALLAX_SPRING);

  return (
    <GalleryProgressContext.Provider value={smoothProgress}>
      <div ref={gridRef} className={className}>
        {children}
      </div>
    </GalleryProgressContext.Provider>
  );
}

function useGalleryProgress(): MotionValue<number> {
  const ctx = useContext(GalleryProgressContext);
  const { scrollYProgress } = useScroll();
  const fallback = useSpring(scrollYProgress, PARALLAX_SPRING);
  return ctx ?? fallback;
}

export function GalleryParallaxColumn({
  index,
  className = "",
  children,
}: {
  index: number;
  className?: string;
  children: React.ReactNode;
}) {
  const prefersReduced = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const progress = useGalleryProgress();
  // Colunas ímpares (index 0, 2, 4) descem levemente; pares (1, 3) sobem sutilmente
  const isOddColumn = index % 2 === 0;
  const y = useTransform(
    progress,
    [0, 1],
    isOddColumn ? [-16, 22] : [16, -22]
  );

  return (
    <motion.div
      style={prefersReduced || !isDesktop ? undefined : { y }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function GalleryPhotoCard({
  index,
  className = "",
  children,
}: {
  index: number;
  className?: string;
  children: React.ReactNode;
}) {
  const prefersReduced = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const restingRotate = !prefersReduced && isDesktop ? (index % 2 === 0 ? -1 : 1) : 0;

  return (
    <motion.figure
      animate={{ rotate: restingRotate }}
      whileHover={prefersReduced ? undefined : { scale: 1.04, rotate: 0 }}
      whileTap={prefersReduced ? undefined : { scale: 0.99 }}
      transition={GALLERY_CARD_SPRING}
      className={className}
    >
      {children}
    </motion.figure>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Banner Editorial do Cardápio — Paralaxe Contínuo (y + scale)            */
/* -------------------------------------------------------------------------- */

export function BannerParallaxImage({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, PARALLAX_SPRING);
  const y = useTransform(smoothProgress, [0, 1], [-12, 44]);
  const scale = useTransform(smoothProgress, [0, 1], [1.08, 1.18]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden pointer-events-none"
    >
      <motion.div
        style={prefersReduced ? { scale: 1.04 } : { y, scale }}
        className={`relative w-full h-full ${className}`}
      >
        {children}
      </motion.div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. Manifesto Sticky — Progresso de Leitura da História ("Quem Somos Nozes")*/
/* -------------------------------------------------------------------------- */

const StoryProgressContext = createContext<MotionValue<number> | null>(null);

export function StoryParallaxTracker({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const storyRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: storyRef,
    offset: ["start 75%", "end 65%"],
  });
  const smoothProgress = useSpring(scrollYProgress, PARALLAX_SPRING);

  return (
    <StoryProgressContext.Provider value={smoothProgress}>
      <div ref={storyRef} className={className}>
        {children}
      </div>
    </StoryProgressContext.Provider>
  );
}

export function StoryReadingProgressBar() {
  const ctx = useContext(StoryProgressContext);
  const { scrollYProgress } = useScroll();
  const fallback = useSpring(scrollYProgress, PARALLAX_SPRING);
  const progress = ctx ?? fallback;
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return null;
  }

  return (
    <div className="w-full pt-3 border-t border-dashed border-[#0047AB]/25 space-y-1.5 text-left">
      <div className="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#0047AB]/85">
        <span>Leitura do Manifesto</span>
        <span className="text-[#D92B2B]">•</span>
      </div>
      <div
        aria-hidden="true"
        className="w-full h-1.5 rounded-full bg-white border border-[#0047AB]/40 overflow-hidden"
      >
        <motion.div
          className="h-full w-full bg-[#0047AB] origin-left"
          style={{ scaleX: progress }}
        />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. Micro-interações Táteis Retrô-Diner (Botões, Links e Cards)             */
/* -------------------------------------------------------------------------- */

interface RetroMotionBaseProps {
  className?: string;
  children: React.ReactNode;
}

export function RetroMotionAnchor({
  className = "",
  children,
  ...props
}: RetroMotionBaseProps &
  Omit<
    React.ComponentPropsWithoutRef<typeof motion.a>,
    "children" | "className"
  >) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.a
      whileHover={prefersReduced ? undefined : { x: -2, y: -2 }}
      whileTap={prefersReduced ? undefined : { x: 2, y: 2 }}
      transition={TACTILE_SPRING}
      className={`btn-retro-tactile ${className}`}
      {...props}
    >
      {children}
    </motion.a>
  );
}

export function RetroMotionButton({
  className = "",
  children,
  ...props
}: RetroMotionBaseProps &
  Omit<
    React.ComponentPropsWithoutRef<typeof motion.button>,
    "children" | "className"
  >) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.button
      whileHover={prefersReduced ? undefined : { x: -2, y: -2 }}
      whileTap={prefersReduced ? undefined : { x: 2, y: 2 }}
      transition={TACTILE_SPRING}
      className={`btn-retro-tactile ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}

const MotionNextLink = motion.create(Link);

export function RetroMotionLink({
  className = "",
  children,
  ...props
}: RetroMotionBaseProps &
  Omit<
    React.ComponentPropsWithoutRef<typeof MotionNextLink>,
    "children" | "className"
  >) {
  const prefersReduced = useReducedMotion();

  return (
    <MotionNextLink
      whileHover={prefersReduced ? undefined : { x: -2, y: -2 }}
      whileTap={prefersReduced ? undefined : { x: 2, y: 2 }}
      transition={TACTILE_SPRING}
      className={`btn-retro-tactile ${className}`}
      {...props}
    >
      {children}
    </MotionNextLink>
  );
}

export function RetroMotionCard({
  className = "",
  children,
  as = "article",
}: RetroMotionBaseProps & { as?: "article" | "div" }) {
  const prefersReduced = useReducedMotion();
  const Component = as === "div" ? motion.div : motion.article;

  return (
    <Component
      whileHover={prefersReduced ? undefined : { x: -2, y: -2 }}
      whileTap={prefersReduced ? undefined : { x: 2, y: 2 }}
      transition={TACTILE_SPRING}
      className={`card-retro-tactile ${className}`}
    >
      {children}
    </Component>
  );
}
