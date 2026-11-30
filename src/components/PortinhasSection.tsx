"use client";

import React, { useState } from "react";
import { Clock, ExternalLink, MapPin, ShoppingBag, Store } from "lucide-react";
import { PORTINHAS_DATA, type PortinhaUnit } from "@/data/patties";

type FilterOption = "all" | PortinhaUnit["category"];

const FILTERS: { id: FilterOption; label: string }[] = [
  { id: "all", label: "Todas as Unidades" },
  { id: "portinha", label: "Portinhas de Rua" },
  { id: "shopping", label: "Shoppings & Aero" },
  { id: "delivery", label: "Delivery Hubs" },
];

const CATEGORY_LABEL: Record<PortinhaUnit["category"], string> = {
  portinha: "Portinha Clássica",
  shopping: "Shopping / Aero",
  delivery: "Delivery Only",
};

export function PortinhasSection() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("all");

  const filteredUnits =
    activeFilter === "all"
      ? PORTINHAS_DATA
      : PORTINHAS_DATA.filter((unit) => unit.category === activeFilter);

  return (
    <section
      id="portinhas"
      className="scroll-mt-24 py-16 sm:py-24 bg-[#F8F7F3] border-t-2 border-[#0047AB]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Cabeçalho */}
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-10">
          <div className="lg:col-span-8 space-y-3">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0047AB] text-white text-xs font-extrabold uppercase tracking-wider border-2 border-[#0047AB]">
              <Store className="w-3.5 h-3.5 text-[#F5B800]" />
              Nossas Portinhas & Delivery
            </span>
            <h2 className="font-display font-black text-3xl sm:text-5xl text-[#0047AB] leading-tight">
              Chegou na portinha, pediu no balcão, saiu feliz.
            </h2>
            <p className="text-base sm:text-lg text-[#0B192C]/85 font-medium max-w-2xl">
              As nossas famosas <strong>Portinhas</strong> são lojas compactas,
              diretas ao ponto e cheias de personalidade em São Paulo: toldo
              listrado azul e branco, chapa tinindo e o seu saquinho quentinho na
              mão em minutos. Prefere receber em casa? Nossos hubs de delivery
              resolvem.
            </p>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <a
              href="https://www.ifood.com.br/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-retro inline-flex items-center gap-2.5 bg-[#D92B2B] text-white font-extrabold text-sm sm:text-base px-6 py-4 rounded-xl border-2 border-[#0047AB] shadow-[4px_4px_0px_#0047AB]"
            >
              <ShoppingBag className="w-5 h-5" />
              <span>Pedir Agora no Delivery</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Filtros */}
        <div
          role="tablist"
          aria-label="Filtrar unidades da Patties"
          className="flex flex-wrap gap-2.5 mb-8"
        >
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold border-2 border-[#0047AB] transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#0047AB] text-white shadow-[3px_3px_0px_#F5B800]"
                    : "bg-white text-[#0047AB] hover:bg-[#F5B800]/25 shadow-[2px_2px_0px_#0047AB]"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Grid de Unidades */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredUnits.map((unit) => (
            <article
              key={unit.id}
              className="bg-white border-2 border-[#0047AB] rounded-2xl overflow-hidden shadow-[4px_4px_0px_#0047AB] flex flex-col justify-between"
            >
              <div>
                {/* Mini Toldo Listrado no Topo de Cada Portinha */}
                <div
                  aria-hidden="true"
                  className="h-3.5 w-full bg-patties-awning border-b-2 border-[#0047AB]"
                />

                <div className="p-5 sm:p-6 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#F5B800] text-[#0B192C] border border-[#0047AB]">
                      {CATEGORY_LABEL[unit.category]}
                    </span>
                    <span className="text-xs font-bold text-[#0047AB]">
                      {unit.neighborhood}
                    </span>
                  </div>

                  <h3 className="font-display font-black text-2xl text-[#0047AB] leading-snug">
                    {unit.name}
                  </h3>

                  <div className="space-y-2.5 text-sm text-[#0B192C]/90">
                    <p className="flex items-start gap-2 font-semibold">
                      <MapPin className="w-4 h-4 text-[#D92B2B] shrink-0 mt-0.5" />
                      <span>{unit.address}</span>
                    </p>
                    <div className="flex items-start gap-2 font-medium text-[#0B192C]/80">
                      <Clock className="w-4 h-4 text-[#0047AB] shrink-0 mt-0.5" />
                      <div className="space-y-0.5">
                        {unit.hours.map((line) => (
                          <p key={line}>{line}</p>
                        ))}
                      </div>
                    </div>
                  </div>

                  {unit.note && (
                    <p className="text-xs font-medium text-[#0B192C]/75 bg-[#F8F7F3] border border-[#0047AB]/30 rounded-lg p-3 leading-relaxed">
                      {unit.note}
                    </p>
                  )}
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-5 pt-2">
                <a
                  href={unit.orderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-retro w-full inline-flex items-center justify-center gap-2 bg-[#F8F7F3] hover:bg-[#F5B800] text-[#0047AB] font-extrabold text-xs sm:text-sm py-2.5 px-4 rounded-xl border-2 border-[#0047AB] shadow-[3px_3px_0px_#0047AB]"
                >
                  <span>Pedir nesta região</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
