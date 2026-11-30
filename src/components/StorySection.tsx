import React from "react";
import Image from "next/image";
import { Egg, HeartHandshake, Sparkles } from "lucide-react";
import { StampBadge } from "./StampBadge";

export function StorySection() {
  return (
    <section
      id="historia"
      className="scroll-mt-24 py-16 sm:py-24 bg-white relative overflow-hidden"
    >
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
        <div className="bg-white border-2 border-[#0047AB] rounded-2xl shadow-[6px_6px_0px_#0047AB] overflow-hidden">
          {/* Cabeçalho da Carta / Manifesto */}
          <div className="bg-[#0047AB] text-white px-6 sm:px-10 py-5 flex flex-wrap items-center justify-between gap-4 border-b-2 border-[#0047AB]">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#F5B800] text-[#0B192C] border-2 border-white">
                <HeartHandshake className="w-5 h-5" strokeWidth={2.5} />
              </span>
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#F5B800]">
                  Manifesto Patties • Carta do Henrique
                </p>
                <h2 className="font-display font-black text-2xl sm:text-3xl leading-none">
                  Quem Somos Nozes
                </h2>
              </div>
            </div>

            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white text-[#0047AB] text-xs font-extrabold uppercase tracking-wider border-2 border-[#F5B800] whitespace-nowrap">
              Born in Brazil. Built for the World.
            </span>
          </div>

          {/* Corpo da Carta */}
          <div className="p-6 sm:p-10 lg:p-12 grid md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-8 space-y-5 text-base sm:text-[17px] leading-relaxed text-[#0B192C]">
              <p className="font-display font-bold text-xl sm:text-2xl text-[#0047AB]">
                Oi, vizinho! Senta aí que a chapa já tá quente.
              </p>

              <p>
                Aqui é o Henrique falando direto com você. A gente sempre
                acreditou que hambúrguer bom não precisa de discurso engessado
                nem de nome difícil no cardápio. Aqui o papo é{" "}
                <strong className="text-[#0047AB]">CPF, não CNPJ</strong>: por
                trás de cada portinha listrada tem gente apaixonada, testando
                ponto de chapa, ajustando a maciez do pão e vibrando quando você
                dá aquela primeira mordida e faz cara de &ldquo;caramba, isso
                aqui tá bom demais&rdquo;.
              </p>

              <p>
                Quando trouxemos o <strong>ultra-smashed</strong> pra valer pro
                Brasil, a ideia era resgatar a alma das antigas lanchonetes:
                bolinha de carne fresca prensada com vontade na chapa quente até
                caramelizar e criar aquela rendinha crocante irresistível nas
                bordas. Tudo simples, rápido, honesto e feito com cuidado
                artesanal de ponta a ponta.
              </p>

              {/* Foto real dos bastidores / equipe */}
              <div className="group bg-[#F8F7F3] border-2 border-[#0047AB] rounded-2xl p-3 shadow-[4px_4px_0px_#0047AB]">
                <div className="grid sm:grid-cols-12 gap-4 items-center">
                  <div className="sm:col-span-5 relative aspect-[345/400] w-full overflow-hidden rounded-xl border-2 border-[#0047AB]">
                    <Image
                      src="/patties-burguer-hamburguers.jpg"
                      alt="Equipe Patties preparando e embalando burgers no balcão"
                      fill
                      sizes="(max-width: 640px) 100vw, 240px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="sm:col-span-7 space-y-2 p-1 sm:p-2">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#D92B2B] text-white text-[10px] font-extrabold uppercase tracking-wider border border-[#0047AB]">
                      Nos Bastidores da Chapa
                    </span>
                    <h3 className="font-display font-black text-xl text-[#0047AB] leading-snug">
                      Gente cuidando do seu saquinho como se fosse pra um amigo.
                    </h3>
                    <p className="text-sm text-[#0B192C]/85 font-medium leading-relaxed">
                      Do boné de lanchonete à gravatinha borboleta, cada turno na
                      chapa tem energia boa, música alta e respeito por quem tá
                      do outro lado do balcão.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-[#F8F7F3] border-2 border-[#0047AB] rounded-xl p-5 shadow-[4px_4px_0px_#0047AB] flex items-start gap-4">
                <div className="shrink-0 w-11 h-11 rounded-xl bg-[#F5B800] border-2 border-[#0047AB] flex items-center justify-center text-[#0047AB]">
                  <Egg className="w-6 h-6" strokeWidth={2.3} />
                </div>
                <div>
                  <h3 className="font-display font-black text-lg text-[#0047AB] mb-1">
                    Compromisso de Verdade: Ovos 100% Livres de Gaiolas
                  </h3>
                  <p className="text-sm sm:text-base text-[#0B192C]/90 leading-relaxed">
                    Cuidar de cada detalhe também é olhar pra quem tá antes da
                    chapa. Por isso, todas as nossas maioneses e receitas usam{" "}
                    <strong>apenas ovos de galinhas livres de gaiolas</strong>.
                    É um combinado inegociável da família Patties.
                  </p>
                </div>
              </div>

              <p className="text-sm sm:text-base font-bold text-[#0047AB] pt-1">
                — Henrique &amp; Família Patties • Feito por pessoas reais, para
                pessoas que amam um baita hambúrguer.
              </p>
            </div>

            {/* Coluna Lateral: Logo Oficial como Selo + Carimbo Jeito Patties */}
            <div className="md:col-span-4 flex flex-col items-center gap-6 bg-[#F8F7F3] border-2 border-dashed border-[#0047AB] rounded-2xl p-6 text-center">
              {/* Selo com Logo Oficial */}
              <div className="flex flex-col items-center gap-2">
                <Image
                  src="/logo.png"
                  alt="Selo Oficial Patties – Famous Hamburgers"
                  width={120}
                  height={120}
                  className="w-28 h-28 rounded-full object-contain bg-white border-2 border-[#0047AB] shadow-[4px_4px_0px_#F5B800] p-1"
                />
                <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#0047AB]">
                  Selo Oficial • Desde SP
                </span>
              </div>

              <StampBadge
                ringText="CPF, NÃO CNPJ • GENTE QUE AMA BURGER • "
                centerTop="JEITO"
                centerBottom="PATTIES"
                variant="blue"
                size="lg"
                spin
              />

              <div className="space-y-2.5 w-full">
                <div className="px-3.5 py-2 rounded-lg bg-white border-2 border-[#0047AB] shadow-[3px_3px_0px_#0047AB] text-xs font-extrabold uppercase tracking-wide text-[#0047AB] flex items-center justify-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#D92B2B]" />
                  <span>Born in Brazil</span>
                </div>
                <div className="px-3.5 py-2 rounded-lg bg-[#F5B800] border-2 border-[#0047AB] shadow-[3px_3px_0px_#0047AB] text-xs font-extrabold uppercase tracking-wide text-[#0B192C]">
                  Built for the World
                </div>
              </div>

              <p className="text-xs font-semibold text-[#0B192C]/75 leading-relaxed">
                De São Paulo para o mundo, sem perder o jeito caseiro de fazer
                chapa quente.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
