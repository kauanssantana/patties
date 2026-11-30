import React from "react";
import { Instagram, MapPin, ShoppingBag } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-patties-checker-blue text-white border-t-4 border-[#F5B800]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid md:grid-cols-12 gap-8 items-start bg-[#0047AB]/95 border-2 border-white rounded-2xl p-6 sm:p-10 shadow-[6px_6px_0px_#F5B800]">
          {/* Marca & Essência */}
          <div className="md:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-3">
              <span className="px-3.5 py-1 bg-white text-[#0047AB] font-display font-black text-2xl rounded-lg border-2 border-[#F5B800]">
                Patties
              </span>
              <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#F5B800]">
                Famous Hamburgers
              </span>
            </div>

            <p className="text-sm sm:text-base text-white/90 leading-relaxed font-medium max-w-sm">
              Making Burgers Like Old Times! Carne fresca na chapa pelando,
              ovos 100% livres de gaiolas e aquele jeito próximo de fazer
              hambúrguer desde 2019.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/30 text-xs font-bold">
              <span>CPF, não CNPJ</span>
              <span className="text-[#F5B800]">•</span>
              <span>Born in Brazil</span>
            </div>
          </div>

          {/* Links Rápidos */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-display font-bold text-lg text-[#F5B800]">
              Navegação
            </h3>
            <ul className="space-y-2 text-sm font-semibold">
              <li>
                <a
                  href="#topo"
                  className="hover:text-[#F5B800] transition-colors"
                >
                  Início
                </a>
              </li>
              <li>
                <a
                  href="#historia"
                  className="hover:text-[#F5B800] transition-colors"
                >
                  Quem Somos Nozes
                </a>
              </li>
              <li>
                <a
                  href="#ultrasmash"
                  className="hover:text-[#F5B800] transition-colors"
                >
                  Clássicos Ultra-Smashed
                </a>
              </li>
              <li>
                <a
                  href="#collabs"
                  className="hover:text-[#F5B800] transition-colors"
                >
                  Collabs Históricas
                </a>
              </li>
              <li>
                <a
                  href="#portinhas"
                  className="hover:text-[#F5B800] transition-colors"
                >
                  Nossas Portinhas
                </a>
              </li>
            </ul>
          </div>

          {/* Canais & Redes */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="font-display font-bold text-lg text-[#F5B800]">
              Cola com a gente
            </h3>
            <div className="flex flex-col gap-3">
              <a
                href="https://www.instagram.com/pattiesburger/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white text-[#0047AB] font-extrabold text-sm border-2 border-[#0047AB] shadow-[3px_3px_0px_#F5B800] hover:-translate-y-0.5 transition-transform w-fit"
              >
                <Instagram className="w-4 h-4" />
                <span>@pattiesburger</span>
              </a>

              <a
                href="https://www.ifood.com.br/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#F5B800] text-[#0B192C] font-extrabold text-sm border-2 border-white shadow-[3px_3px_0px_#0B192C] hover:-translate-y-0.5 transition-transform w-fit"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Pedir Delivery no iFood</span>
              </a>

              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/80 pt-1">
                <MapPin className="w-3.5 h-3.5 text-[#F5B800]" />
                <span>São Paulo & Grande SP • The Original Ultrasmash®</span>
              </p>
            </div>
          </div>
        </div>

        {/* Assinatura Oficial */}
        <div className="mt-8 pt-6 border-t border-white/25 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm font-bold text-white/95">
          <p>
            Entregas com amor • Site desenvolvido com muito amor ❤
          </p>
          <p className="text-white/80">
            © {new Date().getFullYear()} Patties – Famous Hamburgers
          </p>
        </div>
      </div>
    </footer>
  );
}
