"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { AlertCircle, Flame, Info, Sparkles } from "lucide-react";
import {
  COMBO_UPGRADE_NOTE,
  MENU_CATEGORIES,
  MENU_ITEMS,
  REFILL_OFFICIAL_NOTICE,
  formatBRL,
  type MenuCategoryId,
  type MenuItem,
} from "@/data/menu";
import {
  MagneticButton,
  POPIN_SPRING,
  RetroMotionCard,
  TACTILE_SPRING,
  TiltCard3D,
} from "./MotionPrimitives";

type FilterValue = "todos" | MenuCategoryId;

const FILTER_TABS: { id: FilterValue; label: string }[] = [
  { id: "todos", label: "Todos" },
  ...MENU_CATEGORIES.map((cat) => ({ id: cat.id, label: cat.label })),
];

const TAG_COLORS = {
  mustard: "bg-[#F5B800] text-[#0B192C]",
  red: "bg-[#D92B2B] text-white",
  blue: "bg-[#0047AB] text-white",
};

function MenuCard({ item }: { item: MenuItem }) {
  const tagColor = item.tagColor ?? "blue";

  return (
    <TiltCard3D className="h-full">
      <RetroMotionCard className="group bg-white border-2 border-[#0047AB] rounded-xl sm:rounded-2xl p-2.5 sm:p-5 shadow-[3px_3px_0px_#0047AB] sm:shadow-[4px_4px_0px_#0047AB] flex flex-col justify-between h-full">
        <div>
          {/* Foto Oficial do Item com Badge & Preço Sobrepostos com Contraste */}
          <div className="relative aspect-square w-full overflow-hidden rounded-lg sm:rounded-xl border-2 border-[#0047AB] bg-[#F8F7F3] mb-2.5 sm:mb-4">
            <Image
              src={item.imageSrc}
              alt={item.name}
              fill
              sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 280px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />

            {item.tag && (
              <span
                className={`absolute top-1.5 left-1.5 sm:top-2.5 sm:left-2.5 px-2 sm:px-2.5 py-0.5 rounded-full text-[9px] sm:text-xs font-extrabold uppercase tracking-wider border-2 border-[#0047AB] shadow-[2px_2px_0px_#0047AB] whitespace-nowrap max-w-[85%] truncate ${TAG_COLORS[tagColor]}`}
              >
                {item.tag}
              </span>
            )}

            <span className="absolute bottom-1.5 right-1.5 sm:bottom-2.5 sm:right-2.5 font-display font-black text-xs sm:text-sm text-[#0B192C] bg-[#F5B800] px-2 py-0.5 rounded-lg sm:rounded-xl border-2 border-[#0047AB] shadow-[2px_2px_0px_#0047AB] whitespace-nowrap">
              {formatBRL(item.price)}
            </span>
          </div>

          <h3 className="font-display font-black text-sm sm:text-lg leading-snug text-[#0047AB] mb-1 sm:mb-1.5">
            {item.name}
          </h3>

          <p className="text-[11px] sm:text-sm text-[#0B192C]/85 leading-snug sm:leading-relaxed font-medium">
            {item.description}
          </p>
        </div>

        {/* Rodapé do Card: Combo, 2 bolas ou observação de adicional */}
        {(item.comboPrice !== undefined ||
          item.secondaryPriceLabel ||
          item.note) && (
          <div className="mt-2.5 sm:mt-4 pt-2.5 sm:pt-3.5 border-t-2 border-dashed border-[#0047AB]/25 space-y-1.5 sm:space-y-2">
            {item.comboPrice !== undefined && (
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 sm:gap-2 bg-[#F8F7F3] border border-[#0047AB] rounded-lg px-2 sm:px-3 py-1 sm:py-1.5">
                <span className="text-[10px] sm:text-xs font-extrabold uppercase tracking-wide text-[#0047AB]">
                  No Combo
                </span>
                <span className="font-display font-black text-xs sm:text-sm text-[#0047AB] whitespace-nowrap">
                  {formatBRL(item.comboPrice)}
                </span>
              </div>
            )}

            {item.secondaryPriceLabel && (
              <div className="inline-flex items-center gap-1 sm:gap-1.5 bg-[#F8F7F3] border border-[#0047AB] rounded-lg px-2 sm:px-3 py-0.5 sm:py-1 text-[10px] sm:text-xs font-extrabold text-[#0047AB]">
                <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#D92B2B] shrink-0" />
                <span>{item.secondaryPriceLabel}</span>
              </div>
            )}

            {item.note && (
              <p className="text-[10px] sm:text-[11px] font-bold text-[#0B192C]/75 leading-snug">
                {item.note}
              </p>
            )}
          </div>
        )}
      </RetroMotionCard>
    </TiltCard3D>
  );
}

export function MenuCatalog() {
  const [activeCategory, setActiveCategory] = useState<FilterValue>("todos");
  const catalogTopRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const visibleCategories =
    activeCategory === "todos"
      ? MENU_CATEGORIES
      : MENU_CATEGORIES.filter((cat) => cat.id === activeCategory);

  const handleSelectCategory = (category: FilterValue) => {
    setActiveCategory(category);
    const el = catalogTopRef.current;
    if (el && el.getBoundingClientRect().top < 110) {
      requestAnimationFrame(() => {
        el.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      });
    }
  };

  const handleGoToCombos = () => {
    setActiveCategory("combos");
    requestAnimationFrame(() => {
      catalogTopRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  };

  return (
    <section
      ref={catalogTopRef}
      className="scroll-mt-28 py-12 sm:py-16 bg-[#F8F7F3]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Abas de Filtro Interativo com Pílula Elástica (Sticky abaixo do Header) */}
        <div className="sticky top-[104px] sm:top-[112px] z-30 bg-white/95 backdrop-blur-md border-2 border-[#0047AB] rounded-2xl p-3 sm:p-4 shadow-[4px_4px_0px_#0047AB] flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 transition-shadow duration-300 ease-out">
          <div
            role="tablist"
            aria-label="Filtrar cardápio por categoria"
            className="flex flex-nowrap overflow-x-auto sm:flex-wrap gap-2 sm:gap-2.5 pb-1 sm:pb-0"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <motion.button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectCategory(tab.id)}
                  whileHover={prefersReduced ? undefined : { x: -2, y: -2 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.95, x: 2, y: 2 }}
                  transition={TACTILE_SPRING}
                  className={`btn-retro-tactile relative overflow-hidden shrink-0 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm font-extrabold border-2 border-[#0047AB] cursor-pointer whitespace-nowrap ${
                    isActive
                      ? "btn-retro-mustard text-white shadow-[3px_3px_0px_#F5B800]"
                      : "bg-[#F8F7F3] text-[#0047AB] hover:bg-[#F5B800]/25 shadow-[2px_2px_0px_#0047AB]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="menuCategoryPill"
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 26 }
                      }
                      aria-hidden="true"
                      className="absolute inset-0 bg-[#0047AB] rounded-[9px]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </motion.button>
              );
            })}
          </div>

          <span className="hidden sm:inline-block text-xs font-extrabold uppercase tracking-wider text-[#0047AB] whitespace-nowrap">
            {activeCategory === "todos"
              ? `${MENU_ITEMS.length} itens no cardápio`
              : `${MENU_ITEMS.filter((i) => i.category === activeCategory).length} itens nesta categoria`}
          </span>
        </div>

        {/* Listagem por Categorias com AnimatePresence + Pop-In Elástico */}
        <div className="space-y-14">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => {
              const items = MENU_ITEMS.filter(
                (item) => item.category === category.id
              );

              return (
                <motion.div
                  key={category.id}
                  layout={!prefersReduced}
                  initial={
                    prefersReduced ? false : { opacity: 0, y: 20, scale: 0.98 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.96 }
                  }
                  transition={POPIN_SPRING}
                  className="space-y-6"
                >
                  {/* Cabeçalho da Categoria */}
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 pb-4 border-b-2 border-dashed border-[#0047AB]/35">
                    <div className="space-y-1.5">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border-2 border-[#0047AB] shadow-[2px_2px_0px_#0047AB] text-[11px] font-extrabold uppercase tracking-wider text-[#0047AB]">
                        <Flame className="w-3.5 h-3.5 text-[#D92B2B]" />
                        {category.label}
                      </span>
                      <h2 className="font-display font-black text-2xl sm:text-4xl text-[#0047AB] leading-tight">
                        {category.title}
                      </h2>
                    </div>
                    <p className="text-sm font-semibold text-[#0B192C]/80 max-w-md">
                      {category.subtitle}
                    </p>
                  </div>

                  {/* Banner Informativo de Upgrade nos Combos */}
                  {category.id === "combos" && (
                    <div className="bg-white border-2 border-[#0047AB] rounded-2xl p-4 sm:p-5 shadow-[4px_4px_0px_#0047AB] flex items-start sm:items-center gap-3.5">
                      <span className="shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#F5B800] text-[#0B192C] border-2 border-[#0047AB]">
                        <Info className="w-5 h-5" strokeWidth={2.5} />
                      </span>
                      <div className="text-sm font-bold text-[#0B192C]">
                        <span className="text-[#0047AB] uppercase tracking-wide text-xs block font-extrabold">
                          Adicionais &amp; Upgrades do Combo
                        </span>
                        {COMBO_UPGRADE_NOTE}
                      </div>
                    </div>
                  )}

                  {/* Grid de Cards com Tilt 3D + Pop-In em Cascata */}
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-6">
                    <AnimatePresence mode="popLayout">
                      {items.map((item, index) => (
                        <motion.div
                          key={item.id}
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
                          <MenuCard item={item} />
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>

                  {/* Aviso Oficial de Refil na Seção de Bebidas */}
                  {category.id === "bebidas" && (
                    <div className="bg-[#F5B800] border-2 border-[#0047AB] rounded-2xl p-5 sm:p-6 shadow-[4px_4px_0px_#0047AB] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div className="flex items-start sm:items-center gap-3.5">
                        <span className="shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#D92B2B] text-white border-2 border-[#0047AB]">
                          <AlertCircle className="w-5 h-5" strokeWidth={2.5} />
                        </span>
                        <div>
                          <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#0047AB]">
                            Aviso Oficial do Balcão
                          </p>
                          <p className="font-display font-black text-lg sm:text-xl text-[#0B192C]">
                            &ldquo;{REFILL_OFFICIAL_NOTICE}&rdquo;
                          </p>
                        </div>
                      </div>

                      <MagneticButton
                        type="button"
                        onClick={handleGoToCombos}
                        className="shrink-0 bg-white text-[#0047AB] font-extrabold text-xs sm:text-sm px-4 py-2.5 rounded-xl border-2 border-[#0047AB] shadow-[3px_3px_0px_#0047AB] cursor-pointer"
                      >
                        Ver Combos com Refil →
                      </MagneticButton>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
