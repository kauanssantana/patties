import React from "react";
import Image from "next/image";
import { ArrowRight, Flame, MapPin, Sparkles } from "lucide-react";
import {
  HeroBurgerParallax,
  HeroParallaxRoot,
  HeroStampParallax,
  MagneticAnchor,
  RetroMotionCard,
  TiltCard3D,
} from "./MotionPrimitives";
import { ScrollReveal } from "./ScrollReveal";
import { StampBadge } from "./StampBadge";

export function HeroSection() {
  return (
    <HeroParallaxRoot id="topo" className="relative bg-white overflow-x-clip">
      {/* Toldo Listrado Azul e Branco logo abaixo do Header */}
      <div aria-hidden="true" className="w-full">
        <div className="h-7 sm:h-9 w-full bg-patties-awning border-b-2 border-[#0047AB]" />
        <div className="h-3 w-full awning-scallop opacity-95" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-16 sm:pt-12 sm:pb-24">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Coluna Esquerda: Impacto Tipográfico & Manifesto Direto */}
          <div className="lg:col-span-7 space-y-6">
            <ScrollReveal direction="up" delay={0}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F8F7F3] border-2 border-[#0047AB] shadow-[3px_3px_0px_#0047AB]">
                <Flame className="w-4 h-4 text-[#D92B2B]" strokeWidth={2.5} />
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#0047AB]">
                  Chapa Pelando Desde o Dia 1 • SP
                </span>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={80}>
              <h1 className="font-display font-black text-4xl sm:text-6xl lg:text-[4.1rem] leading-[1.02] tracking-tight text-[#0047AB]">
                The Original{" "}
                <span className="relative inline-block text-[#0B192C]">
                  <span className="relative z-10">Ultrasmash®</span>
                  <span
                    aria-hidden="true"
                    className="absolute left-0 bottom-1 sm:bottom-2 w-full h-3 sm:h-4 bg-[#F5B800] -z-0 rounded-sm"
                  />
                </span>
              </h1>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={160}>
              <p className="text-base sm:text-lg text-[#0B192C]/90 leading-relaxed max-w-xl font-medium">
                A gente nasceu com uma missão simples e teimosa: trazer de volta a
                era de ouro dos hambúrgueres de verdade. Carne prensada bem
                fininha na chapa quente até formar aquela{" "}
                <strong className="text-[#0047AB] font-bold">
                  borda rendada super crocante
                </strong>
                , queijo derretendo e zero frescura.
              </p>
            </ScrollReveal>

            {/* Botões Magnéticos de Ação */}
            <ScrollReveal direction="up" delay={240}>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <MagneticAnchor
                  href="#portinhas"
                  className="btn-retro-mustard inline-flex items-center gap-2.5 bg-[#0047AB] text-white font-extrabold text-sm sm:text-base px-6 py-3.5 rounded-xl border-2 border-[#0047AB] shadow-[4px_4px_0px_#F5B800]"
                >
                  <MapPin className="w-5 h-5 text-[#F5B800]" />
                  <span>Conhecer as Portinhas</span>
                </MagneticAnchor>

                <MagneticAnchor
                  href="#entregas"
                  className="inline-flex items-center gap-2 bg-[#F8F7F3] text-[#0047AB] font-extrabold text-sm sm:text-base px-6 py-3.5 rounded-xl border-2 border-[#0047AB] shadow-[4px_4px_0px_#0047AB]"
                >
                  <span>Entregas com Amor</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
                </MagneticAnchor>
              </div>
            </ScrollReveal>

            {/* Pilares rápidos */}
            <ScrollReveal direction="up" delay={320}>
              <div className="pt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm font-bold text-[#0B192C]/80">
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#0047AB]" />
                  Pioneira no Ultra-Smashed no Brasil
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#D92B2B] inline-block" />
                  Ovos 100% Livres de Gaiolas
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#F5B800] inline-block border border-[#0047AB]" />
                  CPF, não CNPJ
                </span>
              </div>
            </ScrollReveal>
          </div>

          {/* Coluna Direita: Tilt 3D + Paralaxe Intenso + Selo Carimbo Interativo */}
          <ScrollReveal
            direction="scale"
            delay={140}
            className="lg:col-span-5 relative flex justify-center"
          >
            <div className="relative w-full max-w-md">
              <HeroBurgerParallax>
                <TiltCard3D>
                  <div className="relative w-full bg-[#F8F7F3] border-2 border-[#0047AB] rounded-2xl shadow-[6px_6px_0px_#0047AB] p-4 sm:p-5">
                    {/* Faixa Quadriculada Decorativa no Topo */}
                    <div className="h-5 w-full bg-patties-checker border-2 border-[#0047AB] rounded-lg mb-4" />

                    {/* Polaroid Principal: Burger + Batatas + Copo Patties */}
                    <RetroMotionCard
                      as="div"
                      className="group bg-white border-2 border-[#0047AB] rounded-xl p-3 shadow-[3px_3px_0px_#0047AB]"
                    >
                      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg border-2 border-[#0047AB]">
                        <Image
                          src="/burguer-front.jpg"
                          alt="Hambúrguer ultra-smashed do Patties acompanhado de batatas fritas e copo oficial"
                          fill
                          priority
                          sizes="(max-width: 1024px) 100vw, 420px"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#D92B2B] text-white text-[10px] font-extrabold uppercase tracking-widest border-2 border-[#0047AB] shadow-[2px_2px_0px_#0047AB] whitespace-nowrap">
                          Chapa Quente • Sem Frescura
                        </span>
                      </div>

                      {/* Legenda estilo Diner */}
                      <div className="mt-3 pt-3 border-t-2 border-dashed border-[#0047AB]/30 flex items-center justify-between gap-3">
                        <div>
                          <p className="font-display font-black text-lg text-[#0047AB] leading-tight">
                            Original Ultrasmash &amp; Fritas
                          </p>
                          <p className="text-xs font-semibold text-[#0B192C]/75">
                            Crosta rendada • Queijo derretido • Saquinho na mão
                          </p>
                        </div>
                        <span className="shrink-0 px-2.5 py-1 rounded-lg bg-[#F5B800] text-[#0B192C] border-2 border-[#0047AB] font-extrabold text-xs whitespace-nowrap">
                          Desde SP
                        </span>
                      </div>
                    </RetroMotionCard>

                    {/* Mini Polaroid Secundária (Fachada Brooklin) no canto inferior esquerdo */}
                    <div className="group card-retro hidden sm:block absolute -bottom-6 -left-6 w-28 bg-white p-1.5 rounded-xl border-2 border-[#0047AB] shadow-[4px_4px_0px_#0047AB] -rotate-6 hover:rotate-0">
                      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg border border-[#0047AB]">
                        <Image
                          src="/patties-burguer-frente-loja-brooklin.jpg"
                          alt="Fachada da Portinha Patties Brooklin"
                          fill
                          sizes="120px"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <p className="text-[9px] font-extrabold uppercase tracking-wider text-center text-[#0047AB] mt-1">
                        Brooklin • 1420B
                      </p>
                    </div>
                  </div>
                </TiltCard3D>
              </HeroBurgerParallax>

              {/* Selo Circular Conectado ao Scroll (-25deg -> 180deg, y 40 -> -110) + Easter Egg no Clique */}
              <HeroStampParallax className="absolute -top-6 -right-4 sm:-top-8 sm:-right-7 z-20">
                <StampBadge
                  ringText="MAKING BURGERS LIKE OLD TIMES! • PATTIES • "
                  centerTop="100%"
                  centerBottom="SMASH"
                  variant="mustard"
                  size="md"
                  spin
                />
              </HeroStampParallax>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </HeroParallaxRoot>
  );
}
