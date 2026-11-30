"use client";

import React, { useState } from "react";
import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import {
  DELIVERY_CHANNELS,
  PORTINHAS_DATA,
  type PortinhaUnit,
} from "@/data/patties";

type FilterOption = "all" | PortinhaUnit["category"];

const FILTERS: { id: FilterOption; label: string }[] = [
  { id: "all", label: "Todas" },
  { id: "portinha", label: "Portinhas de Rua" },
  { id: "shopping", label: "Shoppings & Aero" },
  { id: "delivery", label: "Delivery" },
];

const CATEGORY_LABEL: Record<PortinhaUnit["category"], string> = {
  portinha: "Portinha",
  shopping: "Shopping & Aero",
  delivery: "Delivery Hub",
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
      className="scroll-mt-24 py-20 sm:py-28 bg-white border-t border-[#0047AB]/15 px-5 sm:px-8"
    >
      <div className="max-w-6xl mx-auto space-y-20">
        {/* Bloco 1: Entregas com Amor */}
        <div
          id="entregas"
          className="scroll-mt-28 pb-16 border-b border-[#0047AB]/15 grid lg:grid-cols-12 gap-10 items-start"
        >
          <div className="lg:col-span-5 space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0047AB]">
              Entregas com Amor
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0047AB] leading-tight">
              Do balcão da portinha direto pra sua casa.
            </h2>
            <p className="text-sm sm:text-base font-light text-[#1E293B] leading-relaxed">
              Cada burger sai da chapa embalado com cuidado para manter a borda
              crocante e o queijo derretendo até chegar na sua porta.
            </p>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
            {DELIVERY_CHANNELS.map((channel) => {
              const isExternal = channel.href.startsWith("http");
              return (
                <a
                  key={channel.name}
                  href={channel.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  className="group flex flex-col justify-between p-6 border border-[#0047AB]/20 rounded-xl hover:border-[#0047AB] transition-colors bg-white"
                >
                  <div className="space-y-2 mb-6">
                    <h3 className="font-display font-bold text-xl text-[#0047AB]">
                      {channel.name}
                    </h3>
                    <p className="text-sm font-light text-[#1E293B] leading-relaxed">
                      {channel.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0047AB] group-hover:underline underline-offset-4">
                    <span>{channel.cta}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </a>
              );
            })}
          </div>
        </div>

        {/* Bloco 2: Lista de Portinhas & Unidades */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-3 max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0047AB]">
                Onde Encontrar
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-5xl text-[#0047AB] leading-tight">
                Nossas Portinhas
              </h2>
              <p className="text-base font-light text-[#1E293B] leading-relaxed">
                Escolha a unidade mais perto de você para pedir no balcão ou
                acionar o delivery da região.
              </p>
            </div>

            {/* Filtros Minimalistas */}
            <div
              role="tablist"
              aria-label="Filtrar unidades da Patties"
              className="flex flex-wrap gap-2"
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
                    className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-[0.1em] border transition-colors cursor-pointer ${
                      isActive
                        ? "bg-[#0047AB] text-white border-[#0047AB]"
                        : "bg-white text-[#0047AB] border-[#0047AB]/25 hover:border-[#0047AB]"
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Lista / Grid Limpo */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredUnits.map((unit) => (
              <article
                key={unit.id}
                className="border border-[#0047AB]/20 rounded-xl p-6 sm:p-7 flex flex-col justify-between bg-white hover:border-[#0047AB]/60 transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#0047AB]/10">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0047AB]">
                      {CATEGORY_LABEL[unit.category]}
                    </span>
                    <span className="text-xs font-medium text-[#475569]">
                      {unit.neighborhood}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-2xl text-[#0047AB] leading-snug">
                    {unit.name}
                  </h3>

                  <div className="space-y-2.5 text-sm font-light text-[#1E293B]">
                    <p className="flex items-start gap-2.5">
                      <MapPin
                        className="w-4 h-4 text-[#0047AB] shrink-0 mt-0.5"
                        strokeWidth={1.75}
                      />
                      <span>{unit.address}</span>
                    </p>
                    <div className="flex items-start gap-2.5 text-[#475569]">
                      <Clock
                        className="w-4 h-4 text-[#0047AB] shrink-0 mt-0.5"
                        strokeWidth={1.75}
                      />
                      <div className="space-y-0.5">
                        {unit.hours.map((line) => (
                          <p key={line}>{line}</p>
                        ))}
                      </div>
                    </div>
                  </div>

                  {unit.note && (
                    <p className="text-xs font-light text-[#475569] leading-relaxed pt-1">
                      {unit.note}
                    </p>
                  )}
                </div>

                <div className="pt-6 mt-6 border-t border-[#0047AB]/10">
                  <a
                    href={unit.orderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0047AB] hover:underline underline-offset-4"
                  >
                    <span>Pedir nesta região</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
