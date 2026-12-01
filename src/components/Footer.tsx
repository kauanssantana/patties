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
              <div className="grid grid-cols-[auto_auto] gap-2.5 w-fit items-stretch">
                <a
                  href="https://www.instagram.com/pattiesburger/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram da Patties"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white text-[#0047AB] font-extrabold text-sm border-2 border-[#0047AB] shadow-[3px_3px_0px_#F5B800] hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
                >
                  <Instagram className="w-4 h-4 shrink-0" />
                  <span>@pattiesburger</span>
                </a>

                <a
                  href="https://www.tiktok.com/@pattiesburger?_r=1&_t=ZS-9Brmt3ZkBFd"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok da Patties"
                  className="inline-flex items-center justify-center p-2.5 rounded-xl bg-white text-[#0047AB] font-extrabold text-sm border-2 border-[#0047AB] shadow-[3px_3px_0px_#F5B800] hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    className="w-5 h-5"
                  >
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                  </svg>
                </a>

                <a
                  href="https://www.ifood.com.br/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#F5B800] text-[#0B192C] font-extrabold text-sm border-2 border-white shadow-[3px_3px_0px_#0B192C] hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
                >
                  <ShoppingBag className="w-4 h-4 shrink-0" />
                  <span>Pedir no iFood</span>
                </a>

                <a
                  href="https://api.whatsapp.com/send?phone=5511943686213&text=Ol%C3%A1%20preciso%20de%20ajuda!"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp da Patties"
                  className="inline-flex items-center justify-center p-2.5 rounded-xl bg-white text-[#0047AB] font-extrabold text-sm border-2 border-[#0047AB] shadow-[3px_3px_0px_#F5B800] hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    className="w-5 h-5"
                  >
                    <path d="M12.04 2a9.94 9.94 0 0 0-8.46 15.16L2 22l4.98-1.31A9.94 9.94 0 1 0 12.04 2Zm5.8 14.07c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.37-.14-.19-1.18-1.57-1.18-3 0-1.43.75-2.13 1.02-2.42.27-.29.59-.36.79-.36h.57c.18 0 .43-.07.67.51.25.6.84 2.06.91 2.21.08.15.13.32.02.51-.1.19-.15.31-.31.48-.15.17-.32.38-.46.51-.15.15-.31.32-.13.62.18.31.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.31.15.49.13.67-.08.18-.21.77-.9.98-1.21.21-.31.42-.26.7-.15.29.11 1.82.86 2.13 1.02.31.15.52.23.6.36.08.13.08.76-.16 1.44Z" />
                  </svg>
                </a>
              </div>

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
                <Link href="/delivery" className="hover:underline">
                  Delivery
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
              <li>
                <Link href="/duvidas" className="hover:underline">
                  Dúvidas Frequentes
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
