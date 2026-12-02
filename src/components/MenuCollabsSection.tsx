import React from "react";
import Image from "next/image";
import { Flame, Star } from "lucide-react";
import { FEATURED_MENU_ITEMS, formatBRL } from "@/data/menu";
import {
  MagneticLink,
  PopInGrid,
  PopInGridItem,
  RetroMotionCard,
  TiltCard3D,
} from "./MotionPrimitives";
import { ScrollReveal } from "./ScrollReveal";

const TAG_COLORS = {
  mustard: "bg-[#F5B800] text-[#0B192C]",
  red: "bg-[#D92B2B] text-white",
  blue: "bg-[#0047AB] text-white",
};

export function MenuCollabsSection() {
  return (
    <section
      id="ultrasmash"
      className="scroll-mt-24 py-16 sm:py-24 bg-[#F8F7F3] border-t-2 border-[#0047AB] overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* O Clássico Ultra-Smashed com Fotos Reais */}
        <div className="grid lg:grid-cols-12 gap-8 items-center mb-12">
          <ScrollReveal direction="up" delay={0} className="lg:col-span-7 space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border-2 border-[#0047AB] shadow-[2px_2px_0px_#0047AB] text-xs font-extrabold uppercase tracking-wider text-[#0047AB] whitespace-nowrap">
              <Flame className="w-3.5 h-3.5 text-[#D92B2B]" />
              O Clássico Ultra-Smashed
            </span>
            <h2 className="font-display font-black text-3xl sm:text-5xl text-[#0047AB] leading-tight">
              Fininho na chapa, gigante no sabor.
            </h2>
            <p className="text-base sm:text-lg text-[#0B192C]/85 font-medium">
              Nada de hambúrguer altão difícil de morder. Aqui a carne é
              esmagada até ficar com milímetros de espessura — o segredo pra
              crostinha caramelizada que estala na boca junto com as batatas
              sequinhas.
            </p>

            {/* Selo rápido de técnica */}
            <div className="inline-block bg-[#F5B800] border-2 border-[#0047AB] rounded-xl px-5 py-3 shadow-[4px_4px_0px_#0047AB] -rotate-1">
              <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#0047AB]">
                Segredo da Chapa
              </p>
              <p className="font-display font-black text-lg text-[#0B192C]">
                Reação de Maillard no talo!
              </p>
            </div>
          </ScrollReveal>

          {/* Vitrine Fotográfica Real: Burger + Batatas + Dispenser */}
          <ScrollReveal
            direction="scale"
            delay={120}
            className="lg:col-span-5 grid grid-cols-2 gap-4"
          >
            <div className="group card-retro bg-white border-2 border-[#0047AB] rounded-2xl p-2.5 shadow-[4px_4px_0px_#0047AB] -rotate-1 hover:rotate-0">
              <div className="relative aspect-[345/460] w-full overflow-hidden rounded-xl border border-[#0047AB]">
                <Image
                  src="/atties-burguer-bebida-lanche-batata.jpg"
                  alt="Burger Ultra-Smashed com batatas fritas"
                  fill
                  sizes="(max-width: 1024px) 50vw, 240px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <p className="text-[11px] font-extrabold text-center text-[#0047AB] mt-2">
                Burger &amp; Batatas
              </p>
            </div>

            <div className="group card-retro bg-white border-2 border-[#0047AB] rounded-2xl p-2.5 shadow-[4px_4px_0px_#0047AB] rotate-1 hover:rotate-0 mt-4 sm:mt-6">
              <div className="relative aspect-[345/460] w-full overflow-hidden rounded-xl border border-[#0047AB]">
                <Image
                  src="/patties-burguer-dispenser-de-bebida.jpg"
                  alt="Máquina retrô de refrigerante servido com amor"
                  fill
                  sizes="(max-width: 1024px) 50vw, 240px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <p className="text-[11px] font-extrabold text-center text-[#0047AB] mt-2">
                Refri Retrô &ldquo;Com Amor&rdquo;
              </p>
            </div>
          </ScrollReveal>
        </div>

        {/* Grid dos Clássicos — Cascata Elástica + Tilt 3D */}
        <PopInGrid className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-6">
          {FEATURED_MENU_ITEMS.map((item) => {
            const tagColor = item.tagColor ?? "blue";
            return (
              <PopInGridItem key={item.id} className="h-full">
                <TiltCard3D className="h-full">
                  <RetroMotionCard className="group bg-white border-2 border-[#0047AB] rounded-xl sm:rounded-2xl p-2.5 sm:p-5 shadow-[3px_3px_0px_#0047AB] sm:shadow-[4px_4px_0px_#0047AB] flex flex-col justify-between h-full">
                    <div>
                      <div className="flex items-center justify-between gap-1.5 sm:gap-2 mb-2 sm:mb-3">
                        {item.tag ? (
                          <span
                            className={`inline-block px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[9px] sm:text-xs font-extrabold uppercase tracking-wider border-2 border-[#0047AB] whitespace-nowrap truncate max-w-[82%] ${TAG_COLORS[tagColor]}`}
                          >
                            {item.tag}
                          </span>
                        ) : (
                          <span />
                        )}
                        <Star
                          className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#0047AB] fill-[#F5B800] shrink-0"
                          strokeWidth={2}
                        />
                      </div>

                      {/* Foto Oficial do Item */}
                      <div className="relative aspect-square w-full overflow-hidden rounded-lg sm:rounded-xl border-2 border-[#0047AB] bg-[#F8F7F3] mb-2.5 sm:mb-4">
                        <Image
                          src={item.imageSrc}
                          alt={item.name}
                          fill
                          sizes="(max-width: 1024px) 50vw, 260px"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-2 mb-1.5 sm:mb-2">
                        <h3 className="font-display font-black text-sm sm:text-lg lg:text-xl text-[#0047AB] leading-tight">
                          {item.name}
                        </h3>
                        <span className="shrink-0 w-fit font-display font-black text-xs sm:text-sm px-2 py-0.5 rounded-md sm:rounded-lg text-[#0B192C] bg-[#F5B800] border-2 border-[#0047AB] whitespace-nowrap">
                          {formatBRL(item.price)}
                        </span>
                      </div>

                      {item.comboPrice !== undefined && (
                        <p className="text-[10px] sm:text-xs font-extrabold text-[#0047AB] mb-1.5 sm:mb-2">
                          Combo completo: {formatBRL(item.comboPrice)}
                        </p>
                      )}

                      <p className="text-[11px] sm:text-sm text-[#0B192C]/85 leading-snug sm:leading-relaxed font-medium mb-3 sm:mb-4">
                        {item.description}
                      </p>
                    </div>

                    {item.highlights && item.highlights.length > 0 && (
                      <div className="flex flex-wrap gap-1 sm:gap-1.5 pt-2.5 sm:pt-3.5 border-t-2 border-dashed border-[#0047AB]/25">
                        {item.highlights.map((hl) => (
                          <span
                            key={hl}
                            className="px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-md bg-[#F8F7F3] border border-[#0047AB] text-[9px] sm:text-[11px] font-bold text-[#0047AB] leading-tight"
                          >
                            {hl}
                          </span>
                        ))}
                      </div>
                    )}
                  </RetroMotionCard>
                </TiltCard3D>
              </PopInGridItem>
            );
          })}
        </PopInGrid>

        {/* CTA Magnético Centralizado para o Cardápio Completo */}
        <ScrollReveal direction="up" delay={140} className="mt-10 flex justify-center">
          <MagneticLink
            href="/cardapio"
            className="inline-flex items-center gap-2 border-2 border-[#0047AB] bg-[#F5B800] text-[#0B192C] font-display font-black text-base sm:text-lg px-7 py-3.5 rounded-xl shadow-[4px_4px_0px_#0047AB]"
          >
            <span>Ver Cardápio Completo →</span>
          </MagneticLink>
        </ScrollReveal>
      </div>
    </section>
  );
}
