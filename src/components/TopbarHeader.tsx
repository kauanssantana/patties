"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBag, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/cardapio", label: "Cardápio" },
  { href: "/#galeria", label: "Old Times" },
  { href: "/#sobre", label: "Quem Somos Nozes" },
  { href: "/#ultrasmash", label: "Ultra-Smashed" },
  { href: "/#portinhas", label: "Portinhas" },
];

const MARQUEE_ITEMS = [
  "Making Burgers Like Old Times!",
  "A 1ª Hamburgueria do Brasil especializada em ultra-smashed",
  "CPF, não CNPJ",
  "Ovos 100% Livres de Gaiolas",
  "The Original Ultrasmash®",
];

export function TopbarHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const pathname = usePathname();

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setScrollProgress(ratio);
    };

    const handleScroll = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [pathname]);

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

          {/* Navegação Desktop */}
          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-6"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-bold text-[#0B192C] hover:text-[#0047AB] transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-0.5 after:bg-[#0047AB] hover:after:w-full after:transition-all whitespace-nowrap"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA + Menu Mobile */}
          <div className="flex items-center gap-3">
            <Link
              href="/delivery"
              className="btn-retro inline-flex items-center gap-2 bg-[#F5B800] text-[#0B192C] font-extrabold text-xs sm:text-sm px-4 py-2.5 rounded-lg border-2 border-[#0047AB] shadow-[4px_4px_0px_#0047AB] whitespace-nowrap"
            >
              <ShoppingBag className="w-4 h-4 text-[#0047AB]" strokeWidth={2.5} />
              <span>Entregas com Amor</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border-2 border-[#0047AB] text-[#0047AB] bg-[#F8F7F3] shadow-[2px_2px_0px_#0047AB] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
              aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Drawer Mobile */}
        {mobileOpen && (
          <nav
            aria-label="Menu mobile"
            className="md:hidden border-t-2 border-[#0047AB] bg-[#F8F7F3] px-4 py-4 flex flex-col gap-2"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 rounded-lg font-bold text-[#0B192C] hover:bg-white border-2 border-transparent hover:border-[#0047AB] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}
      </div>

      {/* Barra Fina de Progresso de Leitura */}
      <div
        aria-hidden="true"
        className="w-full h-[3px] bg-[#0047AB]/15 overflow-hidden"
      >
        <div
          className="h-[3px] w-full bg-[#F5B800] origin-left transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>
    </header>
  );
}
