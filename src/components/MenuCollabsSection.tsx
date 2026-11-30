import React from "react";
import Image from "next/image";
import { Flame, Star } from "lucide-react";
import { CLASSIC_ITEMS } from "@/data/patties";

const TAG_COLORS = {
  mustard: "bg-[#F5B800] text-[#0B192C]",
  red: "bg-[#D92B2B] text-white",
  blue: "bg-[#0047AB] text-white",
};

export function MenuCollabsSection() {
  return (
    <section
      id="ultrasmash"
      className="scroll-mt-24 py-16 sm:py-24 bg-[#F8F7F3] border-t-2 border-[#0047AB]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* O Clássico Ultra-Smashed com Fotos Reais */}
        <div className="grid lg:grid-cols-12 gap-8 items-center mb-12">
          <div className="lg:col-span-7 space-y-4">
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
          </div>

          {/* Vitrine Fotográfica Real: Burger + Batatas + Dispenser */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="group bg-white border-2 border-[#0047AB] rounded-2xl p-2.5 shadow-[4px_4px_0px_#0047AB] -rotate-1 hover:rotate-0 transition-transform">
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

            <div className="group bg-white border-2 border-[#0047AB] rounded-2xl p-2.5 shadow-[4px_4px_0px_#0047AB] rotate-1 hover:rotate-0 transition-transform mt-4 sm:mt-6">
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
          </div>
        </div>

        {/* Grid dos Clássicos — Badges alinhados em uma linha e altura uniforme */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CLASSIC_ITEMS.map((item) => (
            <article
              key={item.id}
              className="group bg-white border-2 border-[#0047AB] rounded-2xl p-5 shadow-[4px_4px_0px_#0047AB] hover:-translate-y-1 transition-transform flex flex-col justify-between h-full"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider border-2 border-[#0047AB] whitespace-nowrap ${
                      TAG_COLORS[item.tagColor]
                    }`}
                  >
                    {item.tag}
                  </span>
                  <Star
                    className="w-4 h-4 text-[#0047AB] fill-[#F5B800] shrink-0"
                    strokeWidth={2}
                  />
                </div>

                <h3 className="font-display font-black text-2xl text-[#0047AB] mb-2.5">
                  {item.name}
                </h3>

                <p className="text-sm text-[#0B192C]/85 leading-relaxed font-medium mb-5">
                  {item.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-4 border-t-2 border-dashed border-[#0047AB]/25">
                {item.highlights.map((hl) => (
                  <span
                    key={hl}
                    className="px-2.5 py-1 rounded-md bg-[#F8F7F3] border border-[#0047AB] text-[11px] font-bold text-[#0047AB] whitespace-nowrap"
                  >
                    {hl}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
