"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "#portinhas", label: "PORTINHAS" },
  { href: "#entregas", label: "ENTREGAS COM AMOR" },
  { href: "#quem-somos", label: "QUEM SOMOS NOZES" },
];

export function TopbarHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-sm border-b border-[#0047AB]/15">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-6">
        {/* Logo Oficial Circular à Esquerda */}
        <a
          href="#topo"
          className="inline-flex items-center shrink-0 transition-opacity hover:opacity-85"
          aria-label="Patties – Famous Hamburgers"
        >
          <Image
            src="/logo.png"
            alt="Patties – Famous Hamburgers"
            width={52}
            height={52}
            priority
            className="h-12 w-12 sm:h-[52px] sm:w-[52px] rounded-full object-contain"
          />
        </a>

        {/* Navegação Desktop Minimalista */}
        <div className="hidden md:flex items-center gap-8 lg:gap-10">
          <nav
            aria-label="Navegação principal"
            className="flex items-center gap-7 lg:gap-9"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0047AB] hover:text-[#003582] transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-[#0047AB] hover:after:w-full after:transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Botão Discreto para Delivery */}
          <a
            href="#entregas"
            className="inline-flex items-center justify-center rounded-full border border-[#0047AB] px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0047AB] hover:bg-[#0047AB] hover:text-white transition-colors"
          >
            Delivery
          </a>
        </div>

        {/* Ação + Botão Menu Mobile */}
        <div className="flex md:hidden items-center gap-3">
          <a
            href="#entregas"
            className="inline-flex items-center justify-center rounded-full border border-[#0047AB] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0047AB]"
          >
            Delivery
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#0047AB]/30 text-[#0047AB] hover:bg-[#F3F7FC] transition-colors"
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      {mobileOpen && (
        <nav
          aria-label="Menu mobile"
          className="md:hidden border-t border-[#0047AB]/15 bg-white px-5 py-5 flex flex-col gap-3"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#0047AB] border-b border-[#0047AB]/10 last:border-b-0"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
