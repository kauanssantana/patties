import React from "react";
import Image from "next/image";
import { CRAFT_PILLARS } from "@/data/patties";

export function StorySection() {
  return (
    <section
      id="quem-somos"
      className="scroll-mt-24 py-20 sm:py-28 bg-white border-t border-[#0047AB]/15 px-5 sm:px-8"
    >
      <div className="max-w-6xl mx-auto">
        {/* Cabeçalho editorial com o Selo Oficial */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-16 sm:mb-20">
          <div className="lg:col-span-8 space-y-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0047AB]">
              Quem Somos Nozes
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-[#0047AB] leading-[1.12] tracking-tight">
              A 1ª Hamburgueria do Brasil especializada em ultra-smashed.
            </h2>
            <p className="text-base sm:text-lg font-light text-[#1E293B] leading-relaxed max-w-2xl">
              Nascemos em São Paulo com a missão de devolver o hambúrguer para o
              lugar de onde ele nunca deveria ter saído: simples, crocante,
              acessível e cheio de alma. Cada portinha carrega nossa história de
              chapa quente, receitas diretas ao ponto e respeito por toda a
              cadeia — do produtor ao balcão.
            </p>
          </div>

          {/* Selo Oficial (@public/logo.png) */}
          <div className="lg:col-span-4 flex flex-col items-start lg:items-center justify-center">
            <div className="flex flex-col items-center text-center gap-4 p-6 sm:p-8 border border-[#0047AB]/15 rounded-2xl w-full max-w-xs">
              <Image
                src="/logo.png"
                alt="Selo Oficial Patties – Famous Hamburgers"
                width={132}
                height={132}
                className="w-28 h-28 sm:w-32 sm:h-32 rounded-full object-contain"
              />
              <div className="space-y-1">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0047AB]">
                  The Original Ultrasmash®
                </p>
                <p className="text-xs text-[#475569]">
                  Born in Brazil. Built for the World.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Pilares em formato editorial limpo (sem cards pesados) */}
        <div className="grid md:grid-cols-3 gap-10 lg:gap-12 pt-12 border-t border-[#0047AB]/15">
          {CRAFT_PILLARS.map((pillar) => (
            <div key={pillar.number} className="space-y-3">
              <span className="inline-block text-xs font-semibold tracking-[0.2em] text-[#0047AB]">
                {pillar.number}
              </span>
              <h3 className="font-display font-bold text-2xl text-[#0047AB] leading-snug">
                {pillar.title}
              </h3>
              <p className="text-sm sm:text-base font-light text-[#1E293B] leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
