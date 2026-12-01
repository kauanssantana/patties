import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Instagram, MapPin, ShoppingBag } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-patties-checker-blue text-white border-t-4 border-[#F5B800]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid md:grid-cols-12 gap-8 items-start bg-[#0047AB]/95 border-2 border-white rounded-2xl p-6 sm:p-10 shadow-[6px_6px_0px_#F5B800]">
          {/* Coluna Esquerda: Logo Oficial & Essência */}
          <div className="md:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-3.5">
              <Image
                src="/logo.png"
                alt="Patties – Famous Hamburgers"
                width={64}
                height={64}
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-contain bg-white border-2 border-[#F5B800] p-0.5"
              />
              <div>
                <p className="font-display font-black text-xl leading-none text-white">
                  Patties
                </p>
                <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#F5B800]">
                  Famous Hamburgers
                </span>
              </div>
            </div>

            <p className="text-sm sm:text-base text-white/90 leading-relaxed font-medium max-w-sm">
              Making burgers like old times! A 1ª Hamburgueria do Brasil
              especializada em ultra-smashed. Carne fresca na chapa pelando e
              jeito próximo desde o primeiro dia.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/30 text-xs font-bold">
              <span>CPF, não CNPJ</span>
              <span className="text-[#F5B800]">•</span>
              <span>Born in Brazil</span>
            </div>
          </div>

          {/* Coluna Centro: Redes Sociais & Navegação */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-display font-bold text-lg text-[#F5B800]">
              Nos Acompanhe!
            </h3>
            <div className="flex flex-col gap-3">
              <a
                href="https://www.instagram.com/pattiesburger/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white text-[#0047AB] font-extrabold text-sm border-2 border-[#0047AB] shadow-[3px_3px_0px_#F5B800] hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all w-fit"
              >
                <Instagram className="w-4 h-4" />
                <span>@pattiesburger</span>
              </a>

              <a
                href="https://www.ifood.com.br/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#F5B800] text-[#0B192C] font-extrabold text-sm border-2 border-white shadow-[3px_3px_0px_#0B192C] hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all w-fit"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Pedir no iFood</span>
              </a>

              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/80 pt-1">
                <MapPin className="w-3.5 h-3.5 text-[#F5B800] shrink-0" />
                <span>São Paulo &amp; Grande SP • The Original Ultrasmash®</span>
              </p>
            </div>
          </div>

          {/* Coluna Direita: Compromisso Animal */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="font-display font-bold text-lg text-[#F5B800]">
              Compromisso Animal
            </h3>
            <p className="text-sm text-white/90 leading-relaxed font-medium">
              O Patties assumiu o compromisso de não utilizar ovos (in natura e
              processados) de galinhas confinadas em gaiolas de toda sua cadeia
              de suprimentos.
            </p>
            <ul className="pt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs font-bold text-[#F5B800]">
              <li>
                <Link href="/" className="hover:underline">
                  Início
                </Link>
              </li>
              <li>
                <Link href="/cardapio" className="hover:underline">
                  Cardápio
                </Link>
              </li>
              <li>
                <Link href="/#galeria" className="hover:underline">
                  Old Times
                </Link>
              </li>
              <li>
                <Link href="/#sobre" className="hover:underline">
                  Quem Somos
                </Link>
              </li>
              <li>
                <Link href="/#portinhas" className="hover:underline">
                  Portinhas
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Assinatura Oficial */}
        <div className="mt-8 pt-6 border-t border-white/25 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm font-bold text-white/95">
          <p>Site desenvolvido com muito amor. ❤</p>
          <p className="text-white/80">
            © {new Date().getFullYear()} Patties – Famous Hamburgers
          </p>
        </div>
      </div>
    </footer>
  );
}
