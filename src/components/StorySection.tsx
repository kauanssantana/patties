import React from "react";
import Image from "next/image";
import { HeartHandshake, Sparkles } from "lucide-react";
import {
  RetroMotionCard,
  StoryLogoScrollReaction,
  StoryParallaxTracker,
  StoryReadingProgressBar,
} from "./MotionPrimitives";
import { ScrollReveal } from "./ScrollReveal";

export function StorySection() {
  return (
    <section
      id="historia"
      className="scroll-mt-24 py-16 sm:py-24 bg-white relative overflow-x-clip"
    >
      <span id="sobre" className="block scroll-mt-24" aria-hidden="true" />
      {/* Faixa vertical quadriculada nas laterais em telas grandes */}
      <div
        aria-hidden="true"
        className="hidden xl:block absolute top-0 left-0 h-full w-6 bg-patties-checker border-r-2 border-[#0047AB] opacity-90"
      />
      <div
        aria-hidden="true"
        className="hidden xl:block absolute top-0 right-0 h-full w-6 bg-patties-checker border-l-2 border-[#0047AB] opacity-90"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="bg-white border-2 border-[#0047AB] rounded-2xl shadow-[6px_6px_0px_#0047AB] overflow-clip">
          {/* Cabeçalho da Carta / Manifesto */}
          <ScrollReveal direction="up" delay={0}>
            <div className="bg-[#0047AB] text-white px-6 sm:px-10 py-5 flex flex-wrap items-center justify-between gap-4 border-b-2 border-[#0047AB] rounded-t-[14px]">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#F5B800] text-[#0B192C] border-2 border-white">
                  <HeartHandshake className="w-5 h-5" strokeWidth={2.5} />
                </span>
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#F5B800]">
                    Sobre Nós • CPF, não CNPJ
                  </p>
                  <h2 className="font-display font-black text-2xl sm:text-3xl leading-none">
                    Quem Somos Nozes
                  </h2>
                </div>
              </div>

              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white text-[#0047AB] text-xs font-extrabold uppercase tracking-wider border-2 border-[#F5B800] whitespace-nowrap">
                Democrático, Simples e Fresco
              </span>
            </div>
          </ScrollReveal>

          {/* Corpo da Carta com Tracker de Leitura e Selo Oficial Sticky */}
          <StoryParallaxTracker className="p-6 sm:p-10 lg:p-12 grid md:grid-cols-12 gap-8 items-start">
            <ScrollReveal
              direction="up"
              delay={90}
              className="md:col-span-8 space-y-5 text-base sm:text-[17px] leading-relaxed text-[#0B192C]"
            >
              <p className="font-display font-bold text-xl sm:text-2xl text-[#0047AB]">
                Oi, vizinho! Puxa um banquinho aí que essa história é nossa.
              </p>

              {/* Pilar 1: A origem do cheeseburger */}
              <p>
                Você sabia que especialistas consideram o{" "}
                <strong className="text-[#0047AB]">cheeseburger</strong> a
                comida que mais moldou a sociedade moderna? Não é à toa que são
                mais de <strong>20 bilhões de burgers vendidos por ano</strong>{" "}
                no mundo inteiro. Lá atrás, o padrão original do &ldquo;hambúrguer
                perfeito&rdquo; tinha uma regra de ouro: pão, carne e queijo em
                fatias proporcionais, pensadas para você sentir todos os
                ingredientes juntos, em equilíbrio perfeito a cada mordida.
              </p>

              {/* Pilar 2: Resgate da essência raiz */}
              <p>
                Com a industrialização das grandes redes, muita coisa foi ficando
                padronizada demais e sem alma. O Patties nasceu justamente para
                não deixar morrer o <strong>burger raiz</strong> — aquele
                clássico de verdade que você abre o papel e já tem queijo
                grudado nele. Aqui a gente costuma dizer:{" "}
                <strong className="text-[#0047AB]">
                  &ldquo;quanto mais amassadinho e feio, mais bonito&rdquo;
                </strong>
                . É a carne prensada bem fininha na chapa pelando até virar
                crosta rendada, abraçada pelo pão macio e pelo queijo derretendo.
              </p>

              {/* Pilar 3: O jeito de consumir (Sem garçom e sem Wi-Fi) */}
              <div className="bg-[#F8F7F3] border-2 border-[#0047AB] rounded-xl p-5 shadow-[4px_4px_0px_#0047AB] space-y-2">
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#D92B2B]">
                  Sem Garçom • Sem Wi-Fi • Sem Frescura
                </p>
                <p className="text-sm sm:text-base text-[#0B192C] font-medium leading-relaxed">
                  A nossa proposta também resgata a simplicidade de antigamente:
                  chegar na portinha, pegar sua bag no balcão e comer na praça,
                  no carro ou sentado na calçada trocando ideia com quem você
                  gosta. Sem glamour forçado e sem Wi-Fi —{" "}
                  <strong className="text-[#0047AB]">
                    DEMOCRÁTICO, SIMPLES E FRESCO
                  </strong>
                  . Aqui o papo sempre foi de <strong>CPF, não CNPJ</strong>.
                </p>
              </div>

              <p className="text-sm sm:text-base font-bold text-[#0047AB] pt-1">
                — Henrique &amp; Família Patties • Feito por pessoas reais, para
                pessoas que amam um baita hambúrguer.
              </p>
            </ScrollReveal>

            {/* Coluna Lateral Sticky no Desktop: Logo Reativo ao Scroll + Barra de Progresso */}
            <div className="md:col-span-4 self-start lg:sticky lg:top-28">
              <ScrollReveal direction="scale" delay={160}>
                <RetroMotionCard
                  as="div"
                  className="flex flex-col items-center justify-center gap-6 bg-[#F8F7F3] border-2 border-dashed border-[#0047AB] rounded-2xl px-6 py-8 text-center"
                >
                  <div className="flex flex-col items-center gap-2.5">
                    <StoryLogoScrollReaction>
                      <Image
                        src="/logo.png"
                        alt="Selo Oficial Patties – Famous Hamburgers"
                        width={120}
                        height={120}
                        className="w-28 h-28 rounded-full object-contain bg-white border-2 border-[#0047AB] shadow-[4px_4px_0px_#F5B800] p-1"
                      />
                    </StoryLogoScrollReaction>
                    <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#0047AB]">
                      Selo Oficial • Desde SP
                    </span>
                  </div>

                  <div className="space-y-3 w-full">
                    <div className="px-3.5 py-2 rounded-lg bg-white border-2 border-[#0047AB] shadow-[3px_3px_0px_#0047AB] text-xs font-extrabold uppercase tracking-wide text-[#0047AB] flex items-center justify-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#D92B2B]" />
                      <span>Born in Brazil</span>
                    </div>
                    <div className="px-3.5 py-2 rounded-lg bg-[#F5B800] border-2 border-[#0047AB] shadow-[3px_3px_0px_#0047AB] text-xs font-extrabold uppercase tracking-wide text-[#0B192C]">
                      Built for the World
                    </div>
                  </div>

                  <p className="text-xs font-semibold text-[#0B192C]/75 leading-relaxed max-w-[220px]">
                    De São Paulo para a praça, para o carro e para a calçada — sem
                    perder a alma raiz.
                  </p>

                  <StoryReadingProgressBar />
                </RetroMotionCard>
              </ScrollReveal>
            </div>
          </StoryParallaxTracker>
        </div>
      </div>
    </section>
  );
}
