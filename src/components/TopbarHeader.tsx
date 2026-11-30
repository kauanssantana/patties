"use client";

import React, { useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";

const NAV_LINKS = [
  { href: "#historia", label: "Quem Somos" },
  { href: "#ultrasmash", label: "Ultra-Smashed" },
  { href: "#collabs", label: "Collabs" },
  { href: "#portinhas", label: "Nossas Portinhas" },
];

export function TopbarHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white">
      {/* Topbar Azul Icônica */}
      <div className="bg-[#0047AB] text-white px-4 py-2 border-b-2 border-[#0047AB]">
        <p className="max-w-6xl mx-auto text-center text-[11px] sm:text-xs font-bold tracking-wide uppercase">
          Making Burgers Like Old Times!{" "}
          <span className="text-[#F5B800] mx-1.5">•</span> A 1ª Hamburgueria do
          Brasil especializada em ultra-smashed
        </p>
      </div>

      {/* Navbar Principal */}
      <div className="border-b-2 border-[#0047AB] bg-white/95 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-18 flex items-center justify-between gap-4">
          {/* Logo Tipográfico */}
          <a
            href="#topo"
            className="flex items-center gap-2.5 group"
            aria-label="Patties – Famous Hamburgers"
          >
            <span className="inline-flex items-center justify-center px-3 py-1 bg-[#0047AB] text-white font-display font-black text-xl sm:text-2xl tracking-tight rounded-md border-2 border-[#0047AB] shadow-[3px_3px_0px_#F5B800] group-hover:-translate-y-0.5 transition-transform">
              Patties
            </span>
            <span className="hidden sm:inline-block text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0047AB] leading-tight">
              Famous
              <br />
              Hamburgers
            </span>
          </a>

          {/* Navegação Desktop */}
          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-6"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-bold text-[#0B192C] hover:text-[#0047AB] transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-0.5 after:bg-[#0047AB] hover:after:w-full after:transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA + Menu Mobile */}
          <div className="flex items-center gap-3">
            <a
              href="#portinhas"
              className="btn-retro inline-flex items-center gap-2 bg-[#F5B800] text-[#0B192C] font-extrabold text-xs sm:text-sm px-4 py-2.5 rounded-lg border-2 border-[#0047AB] shadow-[3px_3px_0px_#0047AB]"
            >
              <ShoppingBag className="w-4 h-4 text-[#0047AB]" strokeWidth={2.5} />
              <span>Pedir Delivery</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border-2 border-[#0047AB] text-[#0047AB] bg-[#F8F7F3] shadow-[2px_2px_0px_#0047AB]"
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
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 rounded-lg font-bold text-[#0B192C] hover:bg-white border-2 border-transparent hover:border-[#0047AB] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
