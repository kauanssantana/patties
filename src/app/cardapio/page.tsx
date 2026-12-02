import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ExternalLink, MapPin, ShoppingBag } from "lucide-react";
import { BackToTopButton } from "@/components/BackToTopButton";
import { Footer } from "@/components/Footer";
import { MenuCatalog } from "@/components/MenuCatalog";
import { ParallaxLayer } from "@/components/ParallaxLayer";
import { ScrollReveal } from "@/components/ScrollReveal";
import { TopbarHeader } from "@/components/TopbarHeader";

export const metadata: Metadata = {
  title: "Cardápio Oficial | Patties – Famous Hamburgers",
  description:
    "Confira o cardápio completo da Patties: burgers ultra-smashed, combos com fritas, frango crocante, bebidas, cascões e milk-shakes.",
};

export default function CardapioPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B192C]">
      <TopbarHeader />

      <main className="flex-1">
        {/* Banner Editorial de Topo com Foto Oficial + Overlay Azul Escuro */}
        <section className="relative overflow-hidden border-b-2 border-[#0047AB]">
          <div className="relative min-h-[320px] sm:min-h-[380px] flex items-center overflow-hidden">
            <ParallaxLayer
              speed={0.2}
              className="absolute -inset-y-10 inset-x-0 pointer-events-none"
            >
              <Image
                src="/patties-banner.jpg"
                alt="Burger ultra-smashed, batatas fritas e saquinho clássico da Patties"
                fill
                priority
                sizes="100vw"
                className="object-cover object-center scale-110"
              />
            </ParallaxLayer>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#0B192C]/90 via-[#0047AB]/70 to-[#0B192C]/35"
            />

            <div className="relative z-10 max-w-6xl mx-auto w-full px-4 sm:px-6 py-12 sm:py-16 space-y-4">
              <ScrollReveal direction="up" delay={0}>
                <Link
                  href="/"
                  className="btn-retro btn-retro-mustard inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-[#0047AB] border-2 border-[#0047AB] shadow-[2px_2px_0px_#F5B800] text-xs font-extrabold uppercase tracking-wider"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Voltar para a Home</span>
                </Link>
              </ScrollReveal>

              <div className="max-w-xl space-y-3">
                <ScrollReveal direction="up" delay={80}>
                  <span className="inline-block px-3 py-1 rounded-full bg-[#F5B800] text-[#0B192C] border-2 border-[#0047AB] text-xs font-extrabold uppercase tracking-wider">
                    Cardápio Oficial • The Original Ultrasmash®
                  </span>
                </ScrollReveal>
                <ScrollReveal direction="up" delay={160}>
                  <h1 className="font-display font-black text-4xl sm:text-6xl text-white leading-[1.05] drop-shadow-[0_2px_10px_rgba(11,25,44,0.65)]">
                    O Que Tem Pra Comer
                  </h1>
                </ScrollReveal>
                <ScrollReveal direction="up" delay={240}>
                  <p className="text-base sm:text-lg text-white font-medium leading-relaxed italic drop-shadow-[0_1px_6px_rgba(11,25,44,0.75)]">
                    &ldquo;Abra e seja feliz! Escolha seu ultra-smashed, monte o
                    combo e garanta o cascão.&rdquo;
                  </p>
                </ScrollReveal>
              </div>
            </div>
          </div>

          {/* Faixa de Toldo Listrado Azul e Branco */}
          <div aria-hidden="true" className="w-full bg-white">
            <div className="h-6 sm:h-8 w-full bg-patties-awning border-t-2 border-b-2 border-[#0047AB]" />
            <div className="h-3 w-full awning-scallop opacity-95" />
          </div>
        </section>

        {/* Catálogo Interativo */}
        <MenuCatalog />

        {/* CTA Final: Delivery ou Portinha mais próxima */}
        <section className="py-14 sm:py-20 bg-white border-t-2 border-[#0047AB]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <ScrollReveal direction="up" delay={0}>
              <div className="bg-[#0047AB] text-white border-2 border-[#0047AB] rounded-3xl p-8 sm:p-12 shadow-[6px_6px_0px_#F5B800] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
                <div className="space-y-3 max-w-xl">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#F5B800] text-[#0B192C] border-2 border-white text-xs font-extrabold uppercase tracking-wider">
                    Bateu a Fome?
                  </span>
                  <h2 className="font-display font-black text-3xl sm:text-4xl leading-tight">
                    Peça no delivery ou passe na Portinha mais próxima.
                  </h2>
                  <p className="text-sm sm:text-base text-white/90 font-medium leading-relaxed">
                    Chapa pelando todos os dias pra você pegar sua bag quentinha no
                    balcão ou receber em casa com o mesmo carinho de sempre.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href="https://www.ifood.com.br/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-retro btn-retro-ink inline-flex items-center gap-2.5 bg-[#F5B800] text-[#0B192C] font-extrabold text-sm sm:text-base px-6 py-3.5 rounded-xl border-2 border-white shadow-[4px_4px_0px_#0B192C] whitespace-nowrap"
                  >
                    <ShoppingBag className="w-4 h-4 text-[#0047AB]" />
                    <span>Pedir no Delivery</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>

                  <Link
                    href="/#portinhas"
                    className="btn-retro btn-retro-ink inline-flex items-center gap-2 bg-white text-[#0047AB] font-extrabold text-sm sm:text-base px-6 py-3.5 rounded-xl border-2 border-white shadow-[4px_4px_0px_#0B192C] whitespace-nowrap"
                  >
                    <MapPin className="w-4 h-4 text-[#D92B2B]" />
                    <span>Ver Portinhas</span>
                  </Link>
                </div>
              </div>
            </ScrollReveal>

            <p className="mt-8 text-center text-xs sm:text-sm font-semibold text-[#0B192C]/75">
              Ficou com alguma dúvida sobre pedidos, horários ou unidades?{" "}
              <Link
                href="/duvidas"
                className="font-extrabold text-[#0047AB] underline decoration-[#F5B800] decoration-2 underline-offset-4 hover:text-[#003582]"
              >
                Acesse nossas Dúvidas Frequentes →
              </Link>
            </p>
          </div>
        </section>
      </main>

      <Footer />
      <BackToTopButton />
    </div>
  );
}
