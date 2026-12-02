"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { Menu, ShoppingBag, X } from "lucide-react";
import { MagneticLink, PARALLAX_SPRING } from "./MotionPrimitives";

const NAV_LINKS = [
  { href: "/cardapio", label: "Cardápio", sectionId: null },
  { href: "/#galeria", label: "Old Times", sectionId: "galeria" },
  { href: "/#sobre", label: "Quem Somos Nozes", sectionId: "sobre" },
  { href: "/#ultrasmash", label: "Ultra-Smashed", sectionId: "ultrasmash" },
  { href: "/#portinhas", label: "Portinhas", sectionId: "portinhas" },
] as const;

const MARQUEE_ITEMS = [
  "Making Burgers Like Old Times!",
  "A 1ª Hamburgueria do Brasil especializada em ultra-smashed",
  "CPF, não CNPJ",
  "Ovos 100% Livres de Gaiolas",
  "The Original Ultrasmash®",
];

export function TopbarHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [activeSectionHref, setActiveSectionHref] = useState<string | null>(null);
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const smoothScrollProgress = useSpring(scrollYProgress, PARALLAX_SPRING);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (pathname !== "/") {
      setActiveSectionHref(null);
      return;
    }

    const sectionPairs = [
      { id: "galeria", href: "/#galeria" },
      { id: "historia", href: "/#sobre" },
      { id: "ultrasmash", href: "/#ultrasmash" },
      { id: "portinhas", href: "/#portinhas" },
    ];

    const elements = sectionPairs
      .map((pair) => ({
        href: pair.href,
        el: document.getElementById(pair.id),
      }))
      .filter((item): item is { href: string; el: HTMLElement } => item.el !== null);

    if (elements.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const matched = elements.find((item) => item.el === entry.target);
            if (matched) {
              setActiveSectionHref(matched.href);
            }
          }
        }
      },
      {
        rootMargin: "-35% 0px -50% 0px",
        threshold: 0,
      }
    );

    elements.forEach((item) => observer.observe(item.el));

    const handleTopReset = () => {
      if (window.scrollY < 160) {
        setActiveSectionHref(null);
      }
    };
    window.addEventListener("scroll", handleTopReset, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleTopReset);
    };
  }, [pathname]);

  const routeActiveHref =
    pathname === "/cardapio" ? "/cardapio" : activeSectionHref;
  const indicatorHref = hoveredHref ?? routeActiveHref;

  return (
    <header className="sticky top-0 z-50 w-full bg-white">
      {/* Topbar Azul Animada (Marquee) */}
      <div className="bg-[#0047AB] text-white border-b-2 border-[#0047AB] overflow-hidden py-2">
        <div className="animate-marquee text-[11px] sm:text-xs font-extrabold tracking-wider uppercase whitespace-nowrap">
          {[0, 1].map((dupIdx) => (
            <div key={dupIdx} className="flex items-center">
              {MARQUEE_ITEMS.map((item, itemIdx) => (
                <span key={`${dupIdx}-${itemIdx}`} className="inline-flex items-center">
                  <span className="px-4">{item}</span>
                  <span className="text-[#F5B800]" aria-hidden="true">
                    •
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Navbar Principal */}
      <div className="border-b-2 border-[#0047AB] bg-white/95 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-18 flex items-center justify-between gap-4">
          {/* Logo Oficial */}
          <Link
            href="/"
            className="flex items-center gap-3 group shrink-0"
            aria-label="Patties – Famous Hamburgers"
          >
            <Image
              src="/logo.png"
              alt="Patties – Famous Hamburgers"
              width={48}
              height={48}
              priority
              className="w-11 h-11 sm:w-12 sm:h-12 rounded-full object-contain border-2 border-[#0047AB] bg-white shadow-[2px_2px_0px_#F5B800] group-hover:-translate-y-0.5 transition-transform"
            />
            <span className="hidden sm:inline-block text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0047AB] leading-tight">
              Patties
              <br />
              <span className="text-[#0B192C]/75 font-bold">Famous Burgers</span>
            </span>
          </Link>

          {/* Navegação Desktop com Indicador Deslizante */}
          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-6"
            onMouseLeave={() => setHoveredHref(null)}
          >
            {NAV_LINKS.map((link) => {
              const isRouteActive = routeActiveHref === link.href;
              const hasIndicator = indicatorHref === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onMouseEnter={() => setHoveredHref(link.href)}
                  onClick={() => {
                    if (pathname === "/" && link.href.startsWith("/#")) {
                      setActiveSectionHref(link.href);
                    }
                  }}
                  aria-current={isRouteActive ? "page" : undefined}
                  className={`relative py-1.5 text-sm font-bold transition-colors whitespace-nowrap ${
                    isRouteActive || hasIndicator
                      ? "text-[#0047AB]"
                      : "text-[#0B192C] hover:text-[#0047AB]"
                  }`}
                >
                  <span>{link.label}</span>
                  {hasIndicator && (
                    <motion.span
                      layoutId="headerNavIndicator"
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 420, damping: 32 }
                      }
                      aria-hidden="true"
                      className="absolute left-0 right-0 -bottom-0.5 h-[2.5px] rounded-full bg-[#0047AB]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* CTA Magnético + Menu Mobile */}
          <div className="flex items-center gap-3">
            <MagneticLink
              href="/delivery"
              className="inline-flex items-center gap-2 bg-[#F5B800] text-[#0B192C] font-extrabold text-xs sm:text-sm px-4 py-2.5 rounded-lg border-2 border-[#0047AB] shadow-[4px_4px_0px_#0047AB] whitespace-nowrap"
            >
              <ShoppingBag className="w-4 h-4 text-[#0047AB]" strokeWidth={2.5} />
              <span>Entregas com Amor</span>
            </MagneticLink>

            <motion.button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              whileTap={prefersReduced ? undefined : { scale: 0.94 }}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border-2 border-[#0047AB] text-[#0047AB] bg-[#F8F7F3] shadow-[2px_2px_0px_#0047AB] cursor-pointer"
              aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </motion.button>
          </div>
        </div>

        {/* Drawer Mobile com AnimatePresence */}
        <AnimatePresence initial={false}>
          {mobileOpen && (
            <motion.nav
              aria-label="Menu mobile"
              initial={prefersReduced ? { opacity: 1 } : { height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
              transition={{
                duration: prefersReduced ? 0 : 0.28,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="md:hidden overflow-hidden border-t-2 border-[#0047AB] bg-[#F8F7F3]"
            >
              <div className="px-4 py-4 flex flex-col gap-2">
                {NAV_LINKS.map((link) => {
                  const isActive = routeActiveHref === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      aria-current={isActive ? "page" : undefined}
                      className={`px-3.5 py-2.5 rounded-xl font-bold border-2 transition-colors flex items-center justify-between ${
                        isActive
                          ? "bg-[#0047AB] text-white border-[#0047AB] shadow-[2px_2px_0px_#F5B800]"
                          : "text-[#0B192C] bg-transparent hover:bg-white border-transparent hover:border-[#0047AB]"
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span className="w-2 h-2 rounded-full bg-[#F5B800]" />
                      )}
                    </Link>
                  );
                })}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>

      {/* Barra Fina de Progresso de Leitura (Framer Motion 60fps) */}
      <div
        aria-hidden="true"
        className="w-full h-[3px] bg-[#0047AB]/15 overflow-hidden"
      >
        <motion.div
          className="h-[3px] w-full bg-[#F5B800] origin-left"
          style={prefersReduced ? undefined : { scaleX: smoothScrollProgress }}
        />
      </div>
    </header>
  );
}
