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
        <div className="bg-white border-2 border-[#0047AB] rounded-2xl shadow-[6px_6px_0px_#0047AB] overflow-hidden">
          {/* Cabeçalho da Carta / Manifesto */}
          <div className="bg-[#0047AB] text-white px-6 sm:px-10 py-5 flex flex-wrap items-center justify-between gap-4 border-b-2 border-[#0047AB]">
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

          {/* Corpo da Carta */}
          <div className="p-6 sm:p-10 lg:p-12 grid md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-8 space-y-5 text-base sm:text-[17px] leading-relaxed text-[#0B192C]">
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
                      Gente cuidando da sua bag como se fosse pra um amigo.
                    </h3>
                    <p className="text-sm text-[#0B192C]/85 font-medium leading-relaxed">
                      Do boné de lanchonete à gravatinha borboleta, cada turno na
                      chapa tem energia boa e respeito por quem tá do outro lado
                      do balcão.
                    </p>
                  </div>
                </div>
              </div>

              {/* Compromisso Ovos Livres de Gaiolas */}
              <div className="bg-[#F8F7F3] border-2 border-[#0047AB] rounded-xl p-5 shadow-[4px_4px_0px_#0047AB] flex items-start gap-4">
                <div className="shrink-0 w-11 h-11 rounded-xl bg-[#F5B800] border-2 border-[#0047AB] flex items-center justify-center text-[#0047AB]">
                  <Egg className="w-6 h-6" strokeWidth={2.3} />
                </div>
                <div>
                  <h3 className="font-display font-black text-lg text-[#0047AB] mb-1">
                    Compromisso de Verdade: Ovos 100% Livres de Gaiolas
                  </h3>
                  <p className="text-sm sm:text-base text-[#0B192C]/90 leading-relaxed">
                    Cuidar de cada detalhe também é olhar pra toda a nossa
                    cadeia de suprimentos. Por isso, assumimos o compromisso
                    inegociável de{" "}
                    <strong>
                      não utilizar ovos (in natura ou processados) de galinhas
                      confinadas em gaiolas
                    </strong>
                    .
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
                De São Paulo para a praça, para o carro e para a calçada — sem
                perder a alma raiz.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
