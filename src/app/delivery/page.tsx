import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Bike,
  Clock,
  ExternalLink,
  MapPin,
  Smartphone,
  UtensilsCrossed,
} from "lucide-react";
import { BackToTopButton } from "@/components/BackToTopButton";
import { Footer } from "@/components/Footer";
import {
  BannerParallaxImage,
  RetroMotionAnchor,
  RetroMotionCard,
  RetroMotionLink,
} from "@/components/MotionPrimitives";
import { ScrollReveal } from "@/components/ScrollReveal";
import { TopbarHeader } from "@/components/TopbarHeader";
import { DELIVERY_HUBS, IFOOD_APP_URL } from "@/data/delivery";

export const metadata: Metadata = {
  title: "Entregas com Amor (Delivery) | Patties – Famous Hamburgers",
  description:
    "Peça seu Patties ultra-smashed pelo iFood em uma das nossas 8 bases de entrega em São Paulo, Grande SP, ABC e Campinas.",
};

export default function DeliveryPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B192C]">
      <TopbarHeader />

      <main className="flex-1">
        {/* Topo Editorial ("Entregas com Amor") */}
        <section className="relative overflow-hidden border-b-2 border-[#0047AB]">
          <div className="relative min-h-[290px] sm:min-h-[340px] flex items-center overflow-hidden">
            <BannerParallaxImage>
              <Image
                src="/patties-banner.jpg"
                alt="Fachada com toldo listrado azul e branco da Patties"
                fill
                priority
                sizes="100vw"
                className="object-cover object-center"
              />
            </BannerParallaxImage>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#0B192C]/92 via-[#0047AB]/82 to-[#0B192C]/65"
            />

            <div className="relative z-10 max-w-6xl mx-auto w-full px-4 sm:px-6 py-12 sm:py-16 space-y-4">
              <ScrollReveal direction="up" delay={0}>
                <RetroMotionLink
                  href="/"
                  className="btn-retro-mustard inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-[#0047AB] border-2 border-[#0047AB] shadow-[2px_2px_0px_#F5B800] text-xs font-extrabold uppercase tracking-wider"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Voltar para a Home</span>
                </RetroMotionLink>
              </ScrollReveal>

              <div className="max-w-2xl space-y-3">
                <ScrollReveal direction="up" delay={80}>
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F5B800] text-[#0B192C] border-2 border-[#0047AB] text-xs font-extrabold tracking-wide">
                    <Bike className="w-3.5 h-3.5 text-[#0047AB]" />
                    <span>
                      Ps: Tradução caso fôssemos um site tradicional: DELIVERY
                    </span>
                  </span>
                </ScrollReveal>

                <ScrollReveal direction="up" delay={160}>
                  <h1 className="font-display font-black text-4xl sm:text-6xl text-white leading-[1.05] drop-shadow-[0_2px_10px_rgba(11,25,44,0.65)]">
                    Entregas com Amor
                  </h1>
                </ScrollReveal>

                <ScrollReveal direction="up" delay={240}>
                  <p className="text-base sm:text-lg text-white/95 font-medium leading-relaxed">
                    Do nosso balcão direto pra sua mesa: escolha a base de entrega
                    mais perto de você e peça seu ultra-smashed quentinho no
                    iFood.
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

        {/* Conteúdo Principal */}
        <section className="py-12 sm:py-16 bg-[#F8F7F3]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
            {/* Banner do App iFood */}
            <ScrollReveal direction="up" delay={0}>
              <div className="bg-white border-2 border-[#0047AB] rounded-3xl p-6 sm:p-10 shadow-[6px_6px_0px_#0047AB] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="flex items-start gap-4 max-w-xl">
                  <div className="shrink-0 w-12 h-12 rounded-2xl bg-[#0047AB] text-white border-2 border-[#0047AB] shadow-[3px_3px_0px_#F5B800] flex items-center justify-center">
                    <Smartphone className="w-6 h-6 text-[#F5B800]" />
                  </div>
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#D92B2B]">
                      Pedido Oficial via iFood
                    </span>
                    <h2 className="font-display font-black text-2xl sm:text-3xl text-[#0047AB] leading-tight">
                      Faça seu pedido pelo app do iFood
                    </h2>
                    <p className="text-sm sm:text-base text-[#0B192C]/85 font-medium">
                      Baixe o aplicativo em seu smartphone ou tablet.
                    </p>
                  </div>
                </div>

                <RetroMotionAnchor
                  href={IFOOD_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center gap-2.5 bg-[#F5B800] text-[#0B192C] font-display font-black text-sm sm:text-base px-6 py-3.5 rounded-xl border-2 border-[#0047AB] shadow-[4px_4px_0px_#0047AB] whitespace-nowrap"
                >
                  <span>Baixar App do iFood →</span>
                  <ExternalLink className="w-4 h-4 text-[#0047AB]" />
                </RetroMotionAnchor>
              </div>
            </ScrollReveal>

            {/* Cabeçalho do Grid das 8 Bases de Entrega */}
            <ScrollReveal direction="up" delay={80}>
              <div className="space-y-2 pb-4 border-b-2 border-dashed border-[#0047AB]/35">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border-2 border-[#0047AB] shadow-[2px_2px_0px_#0047AB] text-[11px] font-extrabold uppercase tracking-wider text-[#0047AB]">
                  <MapPin className="w-3.5 h-3.5 text-[#D92B2B]" />8 Bases
                  Oficiais
                </span>
                <h2 className="font-display font-black text-3xl sm:text-4xl text-[#0047AB] leading-tight">
                  Nossas Bases de Entrega
                </h2>
                <p className="text-sm sm:text-base text-[#0B192C]/80 font-medium max-w-2xl">
                  Cada cozinha funciona com operação dedicada ao delivery para o
                  seu burger chegar com a crostinha rendada e as fritas sequinhas.
                </p>
              </div>
            </ScrollReveal>

            {/* Grid dos 8 Hubs de Delivery */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {DELIVERY_HUBS.map((hub, index) => (
                <ScrollReveal
                  key={hub.id}
                  direction="up"
                  delay={(index % 4) * 95}
                  className="h-full"
                >
                  <RetroMotionCard className="group bg-white border-2 border-[#0047AB] rounded-2xl overflow-hidden shadow-[4px_4px_0px_#0047AB] flex flex-col justify-between h-full">
                    <div>
                      {/* Mini Toldo Listrado */}
                      <div
                        aria-hidden="true"
                        className="h-3.5 w-full bg-patties-awning border-b-2 border-[#0047AB]"
                      />

                      <div className="p-5 space-y-4">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F5B800] text-[#0B192C] border border-[#0047AB] text-[10px] font-extrabold uppercase tracking-wider whitespace-nowrap">
                            <Bike className="w-3 h-3 text-[#0047AB]" />
                            <span>Delivery Only</span>
                          </span>
                        </div>

                        <div>
                          <h3 className="font-display font-black text-xl text-[#0047AB] leading-snug">
                            {hub.name}
                          </h3>
                          <p className="text-xs font-bold text-[#0B192C]/65 mt-0.5">
                            {hub.region}
                          </p>
                        </div>

                        <div className="bg-[#F8F7F3] border border-[#0047AB]/35 rounded-xl p-3 space-y-1.5">
                          <p className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#0047AB]">
                            <Clock className="w-3.5 h-3.5 text-[#D92B2B]" />
                            <span>Horários</span>
                          </p>
                          <div className="space-y-1 text-xs font-semibold text-[#0B192C]/85 leading-relaxed">
                            {hub.hours.map((line) => (
                              <p key={line}>{line}</p>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="px-5 pb-5 pt-1">
                      <RetroMotionAnchor
                        href={hub.ifoodUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-retro-mustard w-full inline-flex items-center justify-center gap-2 bg-[#0047AB] text-white font-extrabold text-xs sm:text-sm py-3 px-4 rounded-xl border-2 border-[#0047AB] shadow-[3px_3px_0px_#F5B800]"
                      >
                        <span>Pedir no iFood →</span>
                        <ExternalLink className="w-3.5 h-3.5 text-[#F5B800]" />
                      </RetroMotionAnchor>
                    </div>
                  </RetroMotionCard>
                </ScrollReveal>
              ))}
            </div>

            {/* CTA Secundário para Ver Cardápio ou Portinhas */}
            <ScrollReveal direction="up" delay={100}>
              <div className="bg-[#0047AB] text-white border-2 border-[#0047AB] rounded-3xl p-6 sm:p-10 shadow-[6px_6px_0px_#F5B800] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                <div className="space-y-2 max-w-xl">
                  <h3 className="font-display font-black text-2xl sm:text-3xl leading-tight">
                    Quer conferir os preços antes de pedir?
                  </h3>
                  <p className="text-sm sm:text-base text-white/90 font-medium">
                    Veja o cardápio completo com burgers, combos, frango, bebidas
                    e sorvetes ou encontre uma Portinha de rua.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3.5">
                  <RetroMotionLink
                    href="/cardapio"
                    className="btn-retro-ink inline-flex items-center gap-2 bg-[#F5B800] text-[#0B192C] font-extrabold text-sm px-5 py-3 rounded-xl border-2 border-white shadow-[4px_4px_0px_#0B192C] whitespace-nowrap"
                  >
                    <UtensilsCrossed className="w-4 h-4 text-[#0047AB]" />
                    <span>Ver Cardápio Completo</span>
                  </RetroMotionLink>
                  <RetroMotionLink
                    href="/#portinhas"
                    className="btn-retro-ink inline-flex items-center gap-2 bg-white text-[#0047AB] font-extrabold text-sm px-5 py-3 rounded-xl border-2 border-white shadow-[4px_4px_0px_#0B192C] whitespace-nowrap"
                  >
                    <MapPin className="w-4 h-4 text-[#D92B2B]" />
                    <span>Ver Portinhas</span>
                  </RetroMotionLink>
                </div>
              </div>
            </ScrollReveal>

            <p className="text-center text-xs sm:text-sm font-semibold text-[#0B192C]/75">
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
