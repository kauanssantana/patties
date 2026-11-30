import React from "react";
import { ArrowRight, Flame, MapPin, Sparkles } from "lucide-react";
import { StampBadge } from "./StampBadge";

export function HeroSection() {
  return (
    <section id="topo" className="relative bg-white overflow-hidden">
      {/* Toldo Listrado Azul e Branco */}
      <div aria-hidden="true" className="w-full">
        <div className="h-7 sm:h-9 w-full bg-patties-awning border-b-2 border-[#0047AB]" />
        <div className="h-3 w-full awning-scallop opacity-95" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-16 sm:pt-12 sm:pb-24">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Coluna Esquerda: Mensagem Principal */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F8F7F3] border-2 border-[#0047AB] shadow-[3px_3px_0px_#0047AB]">
              <Flame className="w-4 h-4 text-[#D92B2B]" strokeWidth={2.5} />
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#0047AB]">
                Chapa Pelando Desde o Dia 1 • SP
              </span>
            </div>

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

            <p className="text-base sm:text-lg text-[#0B192C]/90 leading-relaxed max-w-xl font-medium">
              A gente nasceu com uma missão simples e teimosa: trazer de volta a
              era de ouro dos hambúrgueres de verdade. Carne prensada bem fininha
              na chapa quente até formar aquela{" "}
              <strong className="text-[#0047AB] font-bold">
                borda rendada super crocante
              </strong>
              , queijo derretendo e zero frescura.
            </p>

            {/* Botões de Ação */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#portinhas"
                className="btn-retro inline-flex items-center gap-2.5 bg-[#0047AB] text-white font-extrabold text-sm sm:text-base px-6 py-3.5 rounded-xl border-2 border-[#0047AB] shadow-[4px_4px_0px_#F5B800]"
              >
                <MapPin className="w-5 h-5 text-[#F5B800]" />
                <span>Conhecer as Portinhas</span>
              </a>

              <a
                href="#ultrasmash"
                className="btn-retro inline-flex items-center gap-2 bg-[#F8F7F3] text-[#0047AB] font-extrabold text-sm sm:text-base px-6 py-3.5 rounded-xl border-2 border-[#0047AB] shadow-[4px_4px_0px_#0047AB]"
              >
                <span>Fazer Pedido</span>
                <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
              </a>
            </div>

            {/* Micro Prova Social / Pilares */}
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
          </div>

          {/* Coluna Direita: Cartaz / Sticker Retrô + Selo Circular */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-md bg-[#F8F7F3] border-2 border-[#0047AB] rounded-2xl shadow-[6px_6px_0px_#0047AB] p-5 sm:p-6">
              {/* Faixa Quadriculada Decorativa no Topo do Card */}
              <div className="h-5 w-full bg-patties-checker border-2 border-[#0047AB] rounded-lg mb-5" />

              {/* Ilustração Vetorial Original estilo Diner Cartaz */}
              <div className="bg-white border-2 border-[#0047AB] rounded-xl p-6 flex flex-col items-center text-center relative overflow-hidden">
                <span className="inline-block px-3 py-1 rounded-full bg-[#D92B2B] text-white text-[11px] font-extrabold uppercase tracking-widest border border-[#0047AB] mb-4">
                  Receita Original • Chapa Quente
                </span>

                <svg
                  viewBox="0 0 260 190"
                  className="w-56 sm:w-64 h-auto drop-shadow-[3px_3px_0px_#0047AB]"
                  role="img"
                  aria-label="Ilustração retrô de um hambúrguer duplo ultra-smashed da Patties"
                >
                  {/* Prato / Papel Quadriculado Base */}
                  <ellipse
                    cx="130"
                    cy="168"
                    rx="105"
                    ry="14"
                    fill="#F8F7F3"
                    stroke="#0047AB"
                    strokeWidth="3"
                  />
                  {/* Pão Inferior */}
                  <path
                    d="M52 138 C52 154, 208 154, 208 138 L204 128 L56 128 Z"
                    fill="#F5B800"
                    stroke="#0047AB"
                    strokeWidth="3.5"
                    strokeLinejoin="round"
                  />
                  {/* Carne Ultra-Smashed 2 (Borda Rendada) */}
                  <path
                    d="M36 122 L46 116 L214 116 L224 122 L216 130 L44 130 Z"
                    fill="#5C2E14"
                    stroke="#0047AB"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                  {/* Queijo Derretido 2 */}
                  <path
                    d="M48 112 L212 112 L195 127 L172 118 L134 128 L102 117 L70 125 Z"
                    fill="#F5B800"
                    stroke="#0047AB"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                  {/* Carne Ultra-Smashed 1 */}
                  <path
                    d="M38 104 L48 97 L212 97 L222 104 L214 113 L46 113 Z"
                    fill="#6E3719"
                    stroke="#0047AB"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                  {/* Queijo Derretido 1 */}
                  <path
                    d="M52 90 L208 90 L188 105 L155 96 L128 108 L90 97 L62 103 Z"
                    fill="#FFD23F"
                    stroke="#0047AB"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                  {/* Picles e Cebola */}
                  <rect
                    x="68"
                    y="82"
                    width="34"
                    height="9"
                    rx="4"
                    fill="#2E9E5B"
                    stroke="#0047AB"
                    strokeWidth="2.5"
                  />
                  <rect
                    x="156"
                    y="82"
                    width="34"
                    height="9"
                    rx="4"
                    fill="#2E9E5B"
                    stroke="#0047AB"
                    strokeWidth="2.5"
                  />
                  <path
                    d="M106 84 Q130 76 152 84"
                    fill="none"
                    stroke="#D92B2B"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  {/* Pão Superior Fofinho */}
                  <path
                    d="M52 82 C52 34, 208 34, 208 82 Z"
                    fill="#F5B800"
                    stroke="#0047AB"
                    strokeWidth="3.5"
                    strokeLinejoin="round"
                  />
                  {/* Brilho estilo Sticker */}
                  <path
                    d="M78 52 Q96 42 122 44"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  {/* Gergelim */}
                  <ellipse cx="96" cy="58" rx="4" ry="2.2" fill="#FFF7DF" />
                  <ellipse cx="132" cy="52" rx="4" ry="2.2" fill="#FFF7DF" />
                  <ellipse cx="164" cy="60" rx="4" ry="2.2" fill="#FFF7DF" />
                  <ellipse cx="116" cy="68" rx="4" ry="2.2" fill="#FFF7DF" />
                  <ellipse cx="148" cy="69" rx="4" ry="2.2" fill="#FFF7DF" />
                </svg>

                <div className="mt-4 pt-4 border-t-2 border-dashed border-[#0047AB]/30 w-full flex items-center justify-between text-left">
                  <div>
                    <p className="font-display font-black text-lg text-[#0047AB]">
                      Double Ultrasmash
                    </p>
                    <p className="text-xs font-semibold text-[#0B192C]/75">
                      Crosta fininha • Queijo • Zero frescura
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-[#0047AB] text-white font-extrabold text-xs">
                    45g × 2
                  </span>
                </div>
              </div>

              {/* Selo Circular Flutuante */}
              <div className="absolute -top-6 -right-4 sm:-top-8 sm:-right-7 rotate-6">
                <StampBadge
                  ringText="MAKING BURGERS LIKE OLD TIMES! • PATTIES • "
                  centerTop="100%"
                  centerBottom="SMASH"
                  variant="mustard"
                  size="md"
                  spin
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
