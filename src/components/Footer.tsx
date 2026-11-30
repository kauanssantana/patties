import React from "react";
import Image from "next/image";
import { Instagram, ShoppingBag, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-white border-t border-[#0047AB]/20 text-[#1E293B]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-16 pb-10">
        {/* Grid de 3 Colunas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
          {/* Coluna Esquerda: Logo Oficial + Frase */}
          <div className="space-y-4">
            <Image
              src="/logo.png"
              alt="Patties – Famous Hamburgers"
              width={76}
              height={76}
              className="w-[72px] h-[72px] rounded-full object-contain"
            />
            <p className="text-sm font-light text-[#1E293B] leading-relaxed max-w-xs">
              Making burgers like old times! A 1ª Hamburgueria do Brasil
              especializada em ultra-smashed.
            </p>
          </div>

          {/* Coluna Centro: NOS ACOMPANHE! + Ícones minimalistas em azul */}
          <div className="space-y-4 md:text-center flex flex-col md:items-center">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0047AB]">
              NOS ACOMPANHE!
            </h3>

            <div className="flex items-center gap-4">
              <a
                href="https://www.instagram.com/pattiesburger/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram @pattiesburger"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#0047AB]/25 text-[#0047AB] hover:border-[#0047AB] hover:bg-[#F3F7FC] transition-colors"
              >
                <Instagram className="w-4 h-4" strokeWidth={1.75} />
              </a>

              <a
                href="https://www.youtube.com/@pattiesburger"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube Patties"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#0047AB]/25 text-[#0047AB] hover:border-[#0047AB] hover:bg-[#F3F7FC] transition-colors"
              >
                <Youtube className="w-4 h-4" strokeWidth={1.75} />
              </a>

              <a
                href="https://www.ifood.com.br/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Delivery Patties no iFood"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#0047AB]/25 text-[#0047AB] hover:border-[#0047AB] hover:bg-[#F3F7FC] transition-colors"
              >
                <ShoppingBag className="w-4 h-4" strokeWidth={1.75} />
              </a>
            </div>

            <a
              href="https://www.instagram.com/pattiesburger/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-[#0047AB] hover:underline underline-offset-4"
            >
              @pattiesburger
            </a>
          </div>

          {/* Coluna Direita: Compromisso de Bem-Estar Animal */}
          <div className="space-y-3 md:text-right">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0047AB]">
              Compromisso
            </h3>
            <p className="text-sm font-light text-[#1E293B] leading-relaxed">
              O Patties assumiu o compromisso de não utilizar ovos (in natura e
              processados) de galinhas confinadas em gaiolas de toda sua cadeia
              de suprimentos.
            </p>
          </div>
        </div>

        {/* Rodapé Inferior */}
        <div className="mt-14 pt-8 border-t border-[#0047AB]/15 text-center">
          <p className="text-xs sm:text-sm font-medium text-[#0047AB]">
            Site desenvolvido com muito amor. ❤
          </p>
        </div>
      </div>
    </footer>
  );
}
