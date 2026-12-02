"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Clock,
  ExternalLink,
  Heart,
  MapPin,
  ShoppingBag,
  Store,
} from "lucide-react";
import { PORTINHAS_DATA, type PortinhaUnit } from "@/data/patties";
import {
  MagneticAnchor,
  MagneticLink,
  POPIN_SPRING,
  RetroMotionAnchor,
  RetroMotionCard,
  TACTILE_SPRING,
} from "./MotionPrimitives";
import { ScrollReveal } from "./ScrollReveal";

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

function UnitPhotoFrame({ unit }: { unit: PortinhaUnit }) {
  const [failed, setFailed] = useState(false);

  if (!unit.imageSrc || failed) {
    return null;
  }

  return (
    <div className="p-3 pb-0">
      <div className="relative aspect-[4/3] w-full rounded-xl border-2 border-[#0047AB] shadow-[3px_3px_0px_#0047AB] overflow-hidden bg-white">
        <Image
          src={unit.imageSrc}
          alt={unit.imageAlt ?? unit.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
          className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
          onError={() => setFailed(true)}
        />
        <span className="absolute bottom-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-[#0047AB] text-white text-[10px] font-extrabold uppercase tracking-wider border border-white">
          {unit.name}
        </span>
      </div>
    </div>
  );
}

export function PortinhasSection() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("all");
  const prefersReduced = useReducedMotion();

  const filteredUnits =
    activeFilter === "all"
      ? PORTINHAS_DATA
      : PORTINHAS_DATA.filter((unit) => unit.category === activeFilter);

  return (
    <section
      id="portinhas"
      className="scroll-mt-24 py-16 sm:py-24 bg-white border-t-2 border-[#0047AB]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12 sm:space-y-16">
        {/* Seção em Duas Colunas no Desktop: Painel Sticky à Esquerda + Lista de Unidades à Direita */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Coluna Esquerda Sticky no Desktop (título, introdução, contador animado e filtros) */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 self-start space-y-6">
            <ScrollReveal direction="up" delay={0}>
              <div className="space-y-3.5">
                <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0047AB] text-white text-xs font-extrabold uppercase tracking-wider border-2 border-[#0047AB] whitespace-nowrap">
                  <Store className="w-3.5 h-3.5 text-[#F5B800]" />
                  Nossas Portinhas &amp; Delivery
                </span>
                <h2 className="font-display font-black text-3xl sm:text-4xl text-[#0047AB] leading-tight">
                  Chegou na portinha, pediu no balcão, saiu feliz.
                </h2>
                <p className="text-sm sm:text-base text-[#0B192C]/85 font-medium leading-relaxed">
                  As nossas famosas <strong>Portinhas</strong> são lojas compactas,
                  diretas ao ponto e cheias de personalidade em São Paulo: toldo
                  listrado azul e branco, chapa tinindo e o seu saquinho quentinho na
                  mão em minutos.
                </p>
              </div>
            </ScrollReveal>

            {/* Filtros por Região / Formato com Pílula Deslizante e Contador Animado */}
            <ScrollReveal direction="up" delay={80}>
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#0047AB]">
                  <span>Filtrar por formato</span>
                  <span className="inline-flex items-center justify-center min-w-[26px] h-6 px-1.5 rounded-full bg-[#F5B800] text-[#0B192C] border-2 border-[#0047AB] shadow-[2px_2px_0px_#0047AB] overflow-hidden tabular-nums">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={filteredUnits.length}
                        initial={
                          prefersReduced ? false : { y: -12, opacity: 0, scale: 0.7 }
                        }
                        animate={{ y: 0, opacity: 1, scale: 1 }}
                        exit={
                          prefersReduced
                            ? { opacity: 0 }
                            : { y: 12, opacity: 0, scale: 0.7 }
                        }
                        transition={{ type: "spring", stiffness: 420, damping: 22 }}
                      >
                        {filteredUnits.length}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                </div>
                <div
                  role="tablist"
                  aria-label="Filtrar unidades da Patties"
                  className="flex flex-wrap gap-2"
                >
                  {FILTERS.map((filter) => {
                    const isActive = activeFilter === filter.id;
                    return (
                      <motion.button
                        key={filter.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveFilter(filter.id)}
                        whileHover={prefersReduced ? undefined : { x: -2, y: -2 }}
                        whileTap={prefersReduced ? undefined : { scale: 0.95, x: 2, y: 2 }}
                        transition={TACTILE_SPRING}
                        className={`btn-retro-tactile relative overflow-hidden px-3.5 py-2 rounded-xl text-xs font-extrabold border-2 border-[#0047AB] cursor-pointer ${
                          isActive
                            ? "btn-retro-mustard text-white shadow-[3px_3px_0px_#F5B800]"
                            : "bg-[#F8F7F3] text-[#0047AB] hover:bg-[#F5B800]/25 shadow-[2px_2px_0px_#0047AB]"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="portinhaRegionPill"
                            transition={
                              prefersReduced
                                ? { duration: 0 }
                                : { type: "spring", stiffness: 380, damping: 26 }
                            }
                            aria-hidden="true"
                            className="absolute inset-0 bg-[#0047AB] rounded-[9px]"
                          />
                        )}
                        <span className="relative z-10">{filter.label}</span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={140}>
              <MagneticAnchor
                href="https://www.ifood.com.br/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#D92B2B] text-white font-extrabold text-sm px-5 py-3.5 rounded-xl border-2 border-[#0047AB] shadow-[4px_4px_0px_#0047AB] whitespace-nowrap"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Pedir Agora no Delivery</span>
                <ExternalLink className="w-4 h-4" />
              </MagneticAnchor>
            </ScrollReveal>
          </div>

          {/* Coluna Direita: Grid de Unidades com AnimatePresence + Pop-In Elástico */}
          <div className="lg:col-span-8">
            <div className="grid sm:grid-cols-2 gap-6">
              <AnimatePresence mode="popLayout">
                {filteredUnits.map((unit, index) => (
                  <motion.div
                    key={unit.id}
                    layout={!prefersReduced}
                    initial={
                      prefersReduced
                        ? false
                        : { opacity: 0, y: 45, scale: 0.9, rotate: -1.5 }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                    exit={
                      prefersReduced
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.88 }
                    }
                    transition={{
                      ...POPIN_SPRING,
                      delay: prefersReduced ? 0 : (index % 4) * 0.08,
                      layout: { type: "spring", stiffness: 320, damping: 26 },
                    }}
                    className="h-full"
                  >
                    <RetroMotionCard className="group bg-[#F8F7F3] border-2 border-[#0047AB] rounded-2xl overflow-hidden shadow-[4px_4px_0px_#0047AB] flex flex-col justify-between h-full">
                      <div>
                        {/* Mini Toldo Listrado no Topo de Cada Portinha */}
                        <div
                          aria-hidden="true"
                          className="h-3.5 w-full bg-patties-awning border-b-2 border-[#0047AB]"
                        />

                        {/* Foto Real com Moldura Retrô */}
                        <UnitPhotoFrame unit={unit} />

                        <div className="p-5 sm:p-6 space-y-4">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#F5B800] text-[#0B192C] border border-[#0047AB] whitespace-nowrap">
                              {CATEGORY_LABEL[unit.category]}
                            </span>
                            <span className="text-xs font-bold text-[#0047AB] text-right">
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
                            <p className="text-xs font-medium text-[#0B192C]/80 bg-white border border-[#0047AB]/35 rounded-lg p-3 leading-relaxed">
                              {unit.note}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="px-5 sm:px-6 pb-5 pt-2">
                        <RetroMotionAnchor
                          href={unit.orderUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-center gap-2 bg-white hover:bg-[#F5B800] text-[#0047AB] font-extrabold text-xs sm:text-sm py-2.5 px-4 rounded-xl border-2 border-[#0047AB] shadow-[3px_3px_0px_#0047AB]"
                        >
                          <span>Pedir nesta região</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </RetroMotionAnchor>
                      </div>
                    </RetroMotionCard>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Banner Horizontal para Hubs de Delivery / Entregas com Amor + Foto Lifestyle */}
        <ScrollReveal direction="up" delay={100}>
          <div
            id="entregas"
            className="scroll-mt-28 bg-[#0047AB] text-white border-2 border-[#0047AB] rounded-3xl shadow-[6px_6px_0px_#F5B800] overflow-hidden"
          >
            <div className="grid md:grid-cols-12 items-center">
              <div className="md:col-span-5 relative h-64 sm:h-72 md:h-full min-h-[260px] border-b-2 md:border-b-0 md:border-r-2 border-white/30 overflow-hidden group">
                <Image
                  src="/comendo-burger-na-praca-1.jpg"
                  alt="Cliente saboreando hambúrguer e bebida do Patties em banco de praça"
                  fill
                  sizes="(max-width: 768px) 100vw, 420px"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5B800] text-[#0B192C] border-2 border-[#0047AB] text-[10px] font-extrabold uppercase tracking-wider shadow-[2px_2px_0px_#0047AB]">
                  <Heart className="w-3 h-3 fill-[#D92B2B] text-[#D92B2B]" />
                  Experiência de Rua &amp; Delivery
                </span>
              </div>

              <div className="md:col-span-7 p-6 sm:p-10 space-y-4">
                <span className="inline-block px-3 py-1 rounded-full bg-white text-[#0047AB] text-xs font-extrabold uppercase tracking-wider border-2 border-[#F5B800]">
                  Entregas com Amor • Hubs SP
                </span>
                <h3 className="font-display font-black text-2xl sm:text-4xl leading-tight">
                  Do saquinho na praça direto pra sua casa.
                </h3>
                <p className="text-sm sm:text-base text-white/90 font-medium leading-relaxed">
                  Nossos Hubs Exclusivos de Delivery (Rebouças, Santana, Tatuapé,
                  Vila Mariana e Bandeirantes) funcionam a todo vapor para o seu
                  ultrasmash chegar pelando, com a borda rendada crocante e o
                  mesmo carinho do balcão.
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-3.5">
                  <MagneticAnchor
                    href="https://ifoodbr.onelink.me/F4X4/Patties"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-retro-ink inline-flex items-center gap-2 bg-[#F5B800] text-[#0B192C] font-extrabold text-sm px-6 py-3.5 rounded-xl border-2 border-white shadow-[4px_4px_0px_#0B192C]"
                  >
                    <ShoppingBag className="w-4 h-4 text-[#0047AB]" />
                    <span>Pedir no iFood Agora</span>
                    <ExternalLink className="w-4 h-4" />
                  </MagneticAnchor>
                  <MagneticLink
                    href="/delivery"
                    className="btn-retro-ink inline-flex items-center gap-2 bg-white text-[#0047AB] font-extrabold text-sm px-5 py-3.5 rounded-xl border-2 border-white shadow-[4px_4px_0px_#0B192C] whitespace-nowrap"
                  >
                    <span>Ver Todos os Hubs e Horários →</span>
                  </MagneticLink>
                </div>
                <p className="text-xs font-bold text-[#F5B800]">
                  Todos os dias • 11h às 23h
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
