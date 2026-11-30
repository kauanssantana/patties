import React from "react";

export function ManifestoSection() {
  return (
    <section
      id="manifesto"
      className="py-20 sm:py-28 lg:py-32 bg-white px-5 sm:px-8"
    >
      <div className="max-w-3xl mx-auto text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0047AB] mb-5">
          Carta do Fundador • CPF, não CNPJ
        </p>

        <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-[#0047AB] leading-[1.08] tracking-tight mb-10 sm:mb-12">
          Making Burgers Like Old Times!
        </h1>

        <div className="space-y-6 text-base sm:text-lg font-light leading-relaxed sm:leading-[1.85] text-[#1E293B] text-left sm:text-center max-w-2xl mx-auto">
          <p>
            Oi, tudo bem? Aqui é o Henrique. Antes de mais nada, queria te dizer
            uma coisa simples: a gente nunca abriu o Patties pensando em parecer
            uma grande rede ou falar bonito com palavras difíceis. O nosso papo
            sempre foi de{" "}
            <strong className="font-semibold text-[#0047AB]">
              CPF para CPF, nunca de CNPJ
            </strong>
            .
          </p>

          <p>
            Quando a gente começou a prensar aquelas bolinhas de carne bem
            fininhas na chapa pelando até formar a borda crocante que virou a
            nossa marca registrada, o sonho era só resgatar a alegria genuína das
            antigas lanchonetes: você chega na portinha listrada, pede no
            balcão, sente o cheiro da chapa, dá a primeira mordida e pensa{" "}
            <em>&ldquo;caramba, é disso que eu estava falando&rdquo;</em>.
          </p>

          <p>
            Sem gourmetização, sem hambúrguer impossível de segurar e sem
            distância entre quem faz e quem come. É pão fofinho, queijo
            derretido, carne no ponto certo da crosta e um time apaixonado do
            outro lado do balcão cuidando de cada saquinho como se fosse para um
            amigo querido.
          </p>
        </div>

        <div className="mt-10 pt-8 border-t border-[#0047AB]/15 inline-flex flex-col items-center gap-1">
          <p className="font-display italic text-xl text-[#0047AB]">
            Henrique &amp; Família Patties
          </p>
          <span className="text-xs uppercase tracking-[0.16em] text-[#475569]">
            São Paulo • Desde o primeiro dia
          </span>
        </div>
      </div>
    </section>
  );
}
