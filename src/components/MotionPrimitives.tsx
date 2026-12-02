"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import Link from "next/link";
import {
  motion,
  useAnimationControls,
  useAnimationFrame,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "framer-motion";

export const PARALLAX_SPRING = { stiffness: 120, damping: 24 } as const;
export const TACTILE_SPRING = {
  type: "spring" as const,
  stiffness: 520,
  damping: 26,
};
export const POPIN_SPRING = {
  type: "spring" as const,
  stiffness: 240,
  damping: 18,
};
export const GALLERY_CARD_SPRING = {
  type: "spring" as const,
  stiffness: 320,
  damping: 16,
};
export const MAGNETIC_SPRING = { stiffness: 360, damping: 18 } as const;
export const TILT_SPRING = { stiffness: 260, damping: 20 } as const;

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

function wrapRange(min: number, max: number, value: number): number {
  const rangeSize = max - min;
  return ((((value - min) % rangeSize) + rangeSize) % rangeSize) + min;
}

/* -------------------------------------------------------------------------- */
/* 1. Entrada Elástica "Pop-In" + Cascata em Grids (PopInReveal / PopInGrid)  */
/* -------------------------------------------------------------------------- */

export type MotionRevealDirection = "up" | "left" | "right" | "scale";

interface PopInRevealProps {
  children: React.ReactNode;
  delay?: number;
  direction?: MotionRevealDirection;
  className?: string;
  once?: boolean;
}

const POPIN_OFFSETS: Record<
  MotionRevealDirection,
  { x?: number; y?: number; scale?: number; rotate?: number }
> = {
  up: { y: 45, scale: 0.9, rotate: -1.5 },
  left: { x: -45, scale: 0.92, rotate: -2 },
  right: { x: 45, scale: 0.92, rotate: 2 },
  scale: { y: 24, scale: 0.86, rotate: -1.5 },
};

export function PopInReveal({
  children,
  delay = 0,
  direction = "up",
  className = "",
  once = true,
}: PopInRevealProps) {
  const prefersReduced = useReducedMotion();
  const offset = POPIN_OFFSETS[direction];

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 }}
      viewport={{ once, amount: 0.08 }}
      transition={{
        ...POPIN_SPRING,
        delay: delay / 1000,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export const MotionReveal = PopInReveal;

const STAGGER_GRID_VARIANTS = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const STAGGER_ITEM_VARIANTS = {
  hidden: { opacity: 0, y: 45, scale: 0.9, rotate: -1.5 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotate: 0,
    transition: POPIN_SPRING,
  },
};

export function PopInGrid({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={STAGGER_GRID_VARIANTS}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function PopInGridItem({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div variants={STAGGER_ITEM_VARIANTS} className={className}>
      {children}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Faixa Cinética Reativa à Velocidade do Scroll (VelocityMarquee)         */
/* -------------------------------------------------------------------------- */

const VELOCITY_PHRASES = [
  "ULTRA-SMASHED 45G",
  "CROSTA RENDADA",
  "CPF, NÃO CNPJ",
  "SEM WI-FI",
  "ZERO FRESCURA",
  "MAKING BURGERS LIKE OLD TIMES!",
];

export function VelocityMarquee({
  baseVelocity = 3.2,
  className = "",
}: {
  baseVelocity?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 45,
    stiffness: 380,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4.5], {
    clamp: false,
  });

  const directionFactor = useRef(1);

  useAnimationFrame((_, delta) => {
    if (prefersReduced) return;
    const clampedDelta = Math.min(delta, 50);
    let moveBy = directionFactor.current * baseVelocity * (clampedDelta / 1000);

    const vFactor = velocityFactor.get();
    if (vFactor < 0) {
      directionFactor.current = -1;
    } else if (vFactor > 0) {
      directionFactor.current = 1;
    }

    moveBy += directionFactor.current * moveBy * Math.min(Math.abs(vFactor), 6);
    baseX.set(baseX.get() - moveBy);
  });

  const x = useTransform(baseX, (v) => `${wrapRange(-50, 0, v)}%`);

  if (prefersReduced) {
    return (
      <div
        className={`bg-[#0047AB] border-y-2 border-[#0047AB] py-3.5 px-4 text-center ${className}`}
      >
        <p className="font-display font-black text-xs sm:text-sm uppercase tracking-[0.14em] text-[#F5B800]">
          {VELOCITY_PHRASES.join(" • ")}
        </p>
      </div>
    );
  }

  return (
    <div
      aria-label="Destaques da Patties"
      className={`relative bg-[#0047AB] border-y-2 border-[#0B192C] overflow-hidden py-3.5 sm:py-4 select-none ${className}`}
    >
      <div
        aria-hidden="true"
        className="w-full h-[2px] bg-[#F5B800] absolute top-0 left-0 opacity-90"
      />
      <div
        aria-hidden="true"
        className="w-full h-[2px] bg-[#F5B800] absolute bottom-0 left-0 opacity-90"
      />

      <motion.div
        style={{ x }}
        className="flex w-max whitespace-nowrap will-change-transform"
      >
        {[0, 1, 2, 3].map((chunkIdx) => (
          <div key={chunkIdx} className="flex items-center">
            {VELOCITY_PHRASES.map((phrase, idx) => (
              <span
                key={`${chunkIdx}-${idx}`}
                className="inline-flex items-center"
              >
                <span
                  className={`px-4 sm:px-6 font-display font-black text-sm sm:text-lg tracking-[0.12em] uppercase ${
                    idx % 2 === 0 ? "text-[#F5B800]" : "text-white"
                  }`}
                >
                  {phrase}
                </span>
                <span
                  aria-hidden="true"
                  className="text-white/80 font-black text-sm sm:text-base"
                >
                  •
                </span>
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Card 3D Interativo no Mouse (TiltCard3D)                                */
/* -------------------------------------------------------------------------- */

export function TiltCard3D({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const prefersReduced = useReducedMotion();
  const isFinePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const cardRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, TILT_SPRING);
  const smoothY = useSpring(mouseY, TILT_SPRING);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [7, -7]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-7, 7]);

  const enabled = isFinePointer && !prefersReduced;

  useEffect(() => {
    if (!enabled) {
      mouseX.set(0);
      mouseY.set(0);
    }
  }, [enabled, mouseX, mouseY]);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!enabled || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (event.clientX - rect.left) / rect.width - 0.5;
    const yPct = (event.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        enabled
          ? {
              rotateX,
              rotateY,
              transformPerspective: 900,
              transformStyle: "preserve-3d",
            }
          : undefined
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Paralaxe Intenso da Hero + Easter Egg de Carimbo Elástico               */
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
  const y = useTransform(
    progress,
    [0, 1],
    isDesktop ? [-30, 90] : [-12, 42]
  );
  const scale = useTransform(progress, [0, 1], [1, 1.06]);

  return (
    <motion.div
      style={prefersReduced ? undefined : { y, scale }}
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
  const controls = useAnimationControls();

  const y = useTransform(
    progress,
    [0, 1],
    isDesktop ? [40, -110] : [18, -56]
  );
  const rotate = useTransform(progress, [0, 1], [-25, 180]);

  const handleStampEasterEgg = () => {
    if (prefersReduced) return;
    void controls.start({
      scale: [1, 1.3, 0.88, 1.08, 1],
      rotate: [0, -12, 12, 0],
      transition: { duration: 0.52, ease: [0.22, 1, 0.36, 1] },
    });
  };

  return (
    <motion.div
      style={prefersReduced ? undefined : { y, rotate }}
      className={className}
    >
      <motion.button
        type="button"
        onClick={handleStampEasterEgg}
        animate={controls}
        whileHover={prefersReduced ? undefined : { scale: 1.06 }}
        aria-label="Carimbar selo 100% SMASH"
        title="Clique para carimbar!"
        className="cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#0047AB] rounded-full"
      >
        {children}
      </motion.button>
    </motion.div>
  );
}

export function StampEasterEggButton({
  className = "",
  ariaLabel = "Carimbar selo oficial da Patties",
  children,
}: {
  className?: string;
  ariaLabel?: string;
  children: React.ReactNode;
}) {
  const prefersReduced = useReducedMotion();
  const controls = useAnimationControls();

  const handleClick = () => {
    if (prefersReduced) return;
    void controls.start({
      scale: [1, 1.3, 0.88, 1.08, 1],
      rotate: [0, -12, 12, 0],
      transition: { duration: 0.52, ease: [0.22, 1, 0.36, 1] },
    });
  };

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      animate={controls}
      whileHover={prefersReduced ? undefined : { scale: 1.06 }}
      aria-label={ariaLabel}
      title="Clique para carimbar!"
      className={`cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#F5B800] rounded-full ${className}`}
    >
      {children}
    </motion.button>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. Galeria "Making Burgers Like Old Times!" — Paralaxe Intenso + Hover 3D  */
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
  // Colunas ímpares (0, 2, 4) de -55 a 55; pares (1, 3) de 55 a -55
  const isOddColumn = index % 2 === 0;
  const y = useTransform(
    progress,
    [0, 1],
    isOddColumn ? [-55, 55] : [55, -55]
  );

  return (
    <motion.div
      style={prefersReduced || !isDesktop ? undefined : { y }}
      className={`relative hover:z-20 ${className}`}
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
  const isFinePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const progress = useGalleryProgress();
  const [hovered, setHovered] = useState(false);

  const canHover = isFinePointer && !prefersReduced;

  useEffect(() => {
    if (!canHover) {
      setHovered(false);
    }
  }, [canHover]);

  const isOddColumn = index % 2 === 0;
  const scrollRotate = useTransform(
    progress,
    [0, 1],
    isOddColumn ? [-3, 3] : [3, -3]
  );

  const activeScrollRotate = !prefersReduced && isDesktop && !hovered;

  return (
    <motion.figure
      onHoverStart={() => {
        if (canHover) setHovered(true);
      }}
      onHoverEnd={() => setHovered(false)}
      onPointerDown={(e) => {
        if (e.pointerType === "touch") setHovered(false);
      }}
      style={activeScrollRotate ? { rotate: scrollRotate } : undefined}
      animate={canHover && hovered ? { scale: 1.08, rotate: 0 } : { scale: 1 }}
      whileTap={prefersReduced ? undefined : { scale: 0.98 }}
      transition={GALLERY_CARD_SPRING}
      className={`relative transition-shadow duration-200 hover:z-20 hover:shadow-[8px_8px_0px_#0047AB] ${className}`}
    >
      {children}
    </motion.figure>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. Banner Editorial do Cardápio — Paralaxe Cinematográfico (y + scale)     */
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
  const y = useTransform(smoothProgress, [0, 1], ["-18%", "18%"]);
  const scale = useTransform(smoothProgress, [0, 1], [1.2, 1.05]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden pointer-events-none"
    >
      <motion.div
        style={prefersReduced ? { scale: 1.05 } : { y, scale }}
        className={`relative w-full h-[140%] -top-[20%] ${className}`}
      >
        {children}
      </motion.div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 7. Manifesto Sticky — Selo Reativo ao Scroll + Barra Amarela/Azul          */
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
    offset: ["start 75%", "end 60%"],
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

function useStoryProgress(): MotionValue<number> {
  const ctx = useContext(StoryProgressContext);
  const { scrollYProgress } = useScroll();
  const fallback = useSpring(scrollYProgress, PARALLAX_SPRING);
  return ctx ?? fallback;
}

export function StoryLogoScrollReaction({
  children,
}: {
  children: React.ReactNode;
}) {
  const prefersReduced = useReducedMotion();
  const progress = useStoryProgress();
  const rotate = useTransform(progress, [0, 1], [-12, 16]);
  const scale = useTransform(progress, [0, 0.5, 1], [0.95, 1.07, 1]);

  return (
    <motion.div style={prefersReduced ? undefined : { rotate, scale }}>
      <StampEasterEggButton ariaLabel="Carimbar Selo Oficial Patties">
        {children}
      </StampEasterEggButton>
    </motion.div>
  );
}

export function StoryReadingProgressBar() {
  const progress = useStoryProgress();
  const prefersReduced = useReducedMotion();
  const [percent, setPercent] = useState(0);

  useMotionValueEvent(progress, "change", (latest) => {
    const clamped = Math.min(100, Math.max(0, Math.round(latest * 100)));
    setPercent(clamped);
  });

  if (prefersReduced) {
    return null;
  }

  return (
    <div className="w-full pt-4 border-t-2 border-dashed border-[#0047AB]/30 space-y-2 text-left">
      <div className="flex items-center justify-between text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0047AB]">
        <span>Progresso da História</span>
        <span className="px-2 py-0.5 rounded-md bg-[#F5B800] text-[#0B192C] border border-[#0047AB] tabular-nums">
          {percent}%
        </span>
      </div>
      <div
        aria-hidden="true"
        className="w-full h-3 rounded-full bg-white border-2 border-[#0047AB] shadow-[2px_2px_0px_#0047AB] overflow-hidden p-0.5"
      >
        <motion.div
          className="h-full w-full rounded-full bg-gradient-to-r from-[#0047AB] via-[#0047AB] to-[#F5B800] origin-left"
          style={{ scaleX: progress }}
        />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 8. Botões Magnéticos (MagneticButton / MagneticAnchor / MagneticLink)      */
/* -------------------------------------------------------------------------- */

function useMagneticOffset(enabled: boolean, maxPull = 8) {
  const ref = useRef<HTMLElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, MAGNETIC_SPRING);
  const y = useSpring(rawY, MAGNETIC_SPRING);

  useEffect(() => {
    if (!enabled) {
      rawX.set(0);
      rawY.set(0);
    }
  }, [enabled, rawX, rawY]);

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    rawX.set(Math.max(-1, Math.min(1, relX)) * maxPull);
    rawY.set(Math.max(-1, Math.min(1, relY)) * maxPull);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return { ref, x, y, handleMouseMove, handleMouseLeave };
}

interface RetroMotionBaseProps {
  className?: string;
  children: React.ReactNode;
}

export function MagneticAnchor({
  className = "",
  children,
  ...props
}: RetroMotionBaseProps &
  Omit<
    React.ComponentPropsWithoutRef<typeof motion.a>,
    "children" | "className"
  >) {
  const prefersReduced = useReducedMotion();
  const isFinePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const enabled = isFinePointer && !prefersReduced;
  const { ref, x, y, handleMouseMove, handleMouseLeave } = useMagneticOffset(
    enabled,
    8
  );

  return (
    <motion.a
      ref={ref as React.Ref<HTMLAnchorElement>}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={enabled ? { x, y } : undefined}
      whileTap={prefersReduced ? undefined : { scale: 0.94, x: 3, y: 3 }}
      transition={TACTILE_SPRING}
      className={`btn-retro-tactile ${className}`}
      {...props}
    >
      {children}
    </motion.a>
  );
}

export function MagneticButton({
  className = "",
  children,
  ...props
}: RetroMotionBaseProps &
  Omit<
    React.ComponentPropsWithoutRef<typeof motion.button>,
    "children" | "className"
  >) {
  const prefersReduced = useReducedMotion();
  const isFinePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const enabled = isFinePointer && !prefersReduced;
  const { ref, x, y, handleMouseMove, handleMouseLeave } = useMagneticOffset(
    enabled,
    8
  );

  return (
    <motion.button
      ref={ref as React.Ref<HTMLButtonElement>}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={enabled ? { x, y } : undefined}
      whileTap={prefersReduced ? undefined : { scale: 0.94, x: 3, y: 3 }}
      transition={TACTILE_SPRING}
      className={`btn-retro-tactile ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}

const MotionNextLink = motion.create(Link);

export function MagneticLink({
  className = "",
  children,
  ...props
}: RetroMotionBaseProps &
  Omit<
    React.ComponentPropsWithoutRef<typeof MotionNextLink>,
    "children" | "className"
  >) {
  const prefersReduced = useReducedMotion();
  const isFinePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const enabled = isFinePointer && !prefersReduced;
  const { ref, x, y, handleMouseMove, handleMouseLeave } = useMagneticOffset(
    enabled,
    8
  );

  return (
    <MotionNextLink
      ref={ref as React.Ref<HTMLAnchorElement>}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={enabled ? { x, y } : undefined}
      whileTap={prefersReduced ? undefined : { scale: 0.94, x: 3, y: 3 }}
      transition={TACTILE_SPRING}
      className={`btn-retro-tactile ${className}`}
      {...props}
    >
      {children}
    </MotionNextLink>
  );
}

/* Aliases para botões/links e cards táteis retrô-diner */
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
  const isFinePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const canHover = isFinePointer && !prefersReduced;

  return (
    <motion.a
      whileHover={canHover ? { x: -2, y: -2 } : undefined}
      whileTap={prefersReduced ? undefined : { scale: 0.96, x: 3, y: 3 }}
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
  const isFinePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const canHover = isFinePointer && !prefersReduced;

  return (
    <motion.button
      whileHover={canHover ? { x: -2, y: -2 } : undefined}
      whileTap={prefersReduced ? undefined : { scale: 0.96, x: 3, y: 3 }}
      transition={TACTILE_SPRING}
      className={`btn-retro-tactile ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}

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
  const isFinePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const canHover = isFinePointer && !prefersReduced;

  return (
    <MotionNextLink
      whileHover={canHover ? { x: -2, y: -2 } : undefined}
      whileTap={prefersReduced ? undefined : { scale: 0.96, x: 3, y: 3 }}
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
  const isFinePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const canHover = isFinePointer && !prefersReduced;
  const Component = as === "div" ? motion.div : motion.article;

  return (
    <Component
      whileHover={canHover ? { x: -2, y: -2 } : undefined}
      whileTap={prefersReduced ? undefined : { x: 2, y: 2 }}
      transition={TACTILE_SPRING}
      className={`card-retro-tactile ${className}`}
    >
      {children}
    </Component>
  );
}
