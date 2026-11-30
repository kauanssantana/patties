import React from "react";
import { Flame, Sparkles, Star, Ticket } from "lucide-react";
import { CLASSIC_ITEMS, COLLABS_DATA } from "@/data/patties";

const TAG_COLORS = {
  mustard: "bg-[#F5B800] text-[#0B192C]",
  red: "bg-[#D92B2B] text-white",
  blue: "bg-[#0047AB] text-white",
};

export function MenuCollabsSection() {
  return (
    <section id="ultrasmash" className="py-16 sm:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-20">
        {/* BLOCO 1: O Clássico Ultra-Smashed */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-3 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F8F7F3] border-2 border-[#0047AB] text-xs font-extrabold uppercase tracking-wider text-[#0047AB]">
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
                onduladas.
              </p>
            </div>

            {/* Selo rápido de técnica */}
            <div className="shrink-0 bg-[#F5B800] border-2 border-[#0047AB] rounded-xl px-5 py-3.5 shadow-[4px_4px_0px_#0047AB] rotate-1">
              <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#0047AB]">
                Segredo da Chapa
              </p>
              <p className="font-display font-black text-lg text-[#0B192C]">
                Reação de Maillard no talo!
              </p>
            </div>
          </div>

          {/* Grid dos Clássicos */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CLASSIC_ITEMS.map((item) => (
              <article
                key={item.id}
                className="group bg-[#F8F7F3] border-2 border-[#0047AB] rounded-2xl p-5 shadow-[4px_4px_0px_#0047AB] hover:-translate-y-1 transition-transform flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider border-2 border-[#0047AB] ${
                        TAG_COLORS[item.tagColor]
                      }`}
                    >
                      {item.tag}
                    </span>
                    <Star
                      className="w-4 h-4 text-[#0047AB] fill-[#F5B800]"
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
                      className="px-2.5 py-1 rounded-md bg-white border border-[#0047AB] text-[11px] font-bold text-[#0047AB]"
                    >
                      {hl}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* BLOCO 2: Collabs & Edições Especiais */}
        <div
          id="collabs"
          className="scroll-mt-28 bg-[#F8F7F3] border-2 border-[#0047AB] rounded-3xl p-6 sm:p-10 shadow-[6px_6px_0px_#0047AB] relative overflow-hidden"
        >
          {/* Faixa quadriculada no topo */}
          <div
            aria-hidden="true"
            className="h-4 w-full bg-patties-checker border-2 border-[#0047AB] rounded-lg mb-8"
          />

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="space-y-2.5 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D92B2B] text-white border-2 border-[#0047AB] text-xs font-extrabold uppercase tracking-wider">
                <Ticket className="w-3.5 h-3.5" />
                Álbum de Figurinhas Patties
              </span>
              <h2 className="font-display font-black text-3xl sm:text-4xl text-[#0047AB]">
                Collabs Icônicas & Edições Especiais
              </h2>
              <p className="text-sm sm:text-base text-[#0B192C]/85 font-medium">
                Quando a gente junta a nossa chapa com histórias que moram no
                coração da galera, vira item de colecionador. Dá uma olhada em
                alguns capítulos que marcaram época:
              </p>
            </div>

            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0047AB] bg-white px-4 py-2 rounded-full border-2 border-[#0047AB]">
              <Sparkles className="w-4 h-4 text-[#F5B800]" />
              <span>Edições Limitadas & Memoráveis</span>
            </div>
          </div>

          {/* Cards estilo Figurinha / Carimbo Colecionável */}
          <div className="grid md:grid-cols-3 gap-6">
            {COLLABS_DATA.map((collab, idx) => {
              const tiltClass =
                idx === 0
                  ? "md:-rotate-1"
                  : idx === 1
                  ? "md:rotate-1"
                  : "md:-rotate-1";

              return (
                <article
                  key={collab.id}
                  className={`bg-white border-2 border-[#0047AB] rounded-2xl p-5 shadow-[5px_5px_0px_#0047AB] hover:rotate-0 transition-transform flex flex-col justify-between ${tiltClass}`}
                >
                  <div>
                    {/* Topo estilo carimbo/figurinha */}
                    <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b-2 border-[#0047AB]">
                      <span
                        className={`px-3 py-1 rounded-md text-[11px] font-extrabold uppercase tracking-wider border border-[#0047AB] ${
                          TAG_COLORS[collab.badgeColor]
                        }`}
                      >
                        {collab.edition}
                      </span>
                      <span className="font-display font-black text-sm text-[#0047AB] bg-[#F8F7F3] px-2.5 py-0.5 rounded-full border border-[#0047AB]">
                        {collab.year}
                      </span>
                    </div>

                    <p className="text-xs font-extrabold uppercase tracking-widest text-[#D92B2B] mb-1">
                      {collab.subtitle}
                    </p>
                    <h3 className="font-display font-black text-2xl text-[#0047AB] mb-3 leading-snug">
                      {collab.title}
                    </h3>
                    <p className="text-sm text-[#0B192C]/85 leading-relaxed font-medium mb-5">
                      {collab.description}
                    </p>
                  </div>

                  {/* Itens colecionáveis */}
                  <div className="bg-[#F8F7F3] border-2 border-dashed border-[#0047AB] rounded-xl p-3">
                    <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#0047AB] mb-2">
                      Destaques da Edição
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {collab.collectibles.map((item) => (
                        <span
                          key={item}
                          className="text-[11px] font-bold px-2 py-0.5 rounded bg-white border border-[#0047AB] text-[#0B192C]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
