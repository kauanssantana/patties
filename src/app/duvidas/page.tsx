import type { Metadata } from "next";
import {
  ArrowLeft,
  Clock,
  ExternalLink,
  HelpCircle,
  Mail,
  MessageCircle,
} from "lucide-react";
import { BackToTopButton } from "@/components/BackToTopButton";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Footer } from "@/components/Footer";
import {
  RetroMotionAnchor,
  RetroMotionCard,
  RetroMotionLink,
} from "@/components/MotionPrimitives";
import { ScrollReveal } from "@/components/ScrollReveal";
import { TopbarHeader } from "@/components/TopbarHeader";

export const metadata: Metadata = {
  title: "Dúvidas Frequentes | Patties – Famous Hamburgers",
  description:
    "Respostas rápidas sobre pedidos no iFood, retirada nas Portinhas físicas, horários de funcionamento do delivery e canais oficiais de suporte da Patties.",
};

const WHATSAPP_URL =
  "https://api.whatsapp.com/send?phone=5511943686213&text=Ol%C3%A1%20preciso%20de%20ajuda!";

export default function DuvidasPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B192C]">
      <TopbarHeader />

      <main className="flex-1">
        {/* Topo Editorial ("Precisando de ajuda?") */}
        <section className="bg-white border-b-2 border-[#0047AB]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-5">
            <ScrollReveal direction="up" delay={0}>
              <RetroMotionLink
                href="/"
                className="btn-retro-mustard inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F8F7F3] text-[#0047AB] border-2 border-[#0047AB] shadow-[2px_2px_0px_#F5B800] text-xs font-extrabold uppercase tracking-wider"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Voltar para a Home</span>
              </RetroMotionLink>
            </ScrollReveal>

            <div className="space-y-3 max-w-2xl">
              <ScrollReveal direction="up" delay={80}>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F5B800] text-[#0B192C] border-2 border-[#0047AB] shadow-[2px_2px_0px_#0047AB] text-xs font-extrabold uppercase tracking-wider">
                  <HelpCircle className="w-3.5 h-3.5 text-[#0047AB]" />
                  <span>CENTRAL DE AJUDA • SUPORTE PATTIES</span>
                </span>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={160}>
                <h1 className="font-display font-black text-4xl sm:text-6xl text-[#0047AB] leading-[1.05]">
                  Dúvidas Frequentes
                </h1>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={240}>
                <p className="text-base sm:text-lg text-[#0B192C]/85 font-medium leading-relaxed">
                  Precisando de ajuda? Reunimos aqui as respostas rápidas sobre
                  pedidos, nossas Portinhas físicas, horários de funcionamento e
                  suporte direto com a nossa equipe.
                </p>
              </ScrollReveal>
            </div>
          </div>

          {/* Faixa de Toldo Listrado Azul e Branco */}
          <div aria-hidden="true" className="w-full bg-white">
            <div className="h-6 sm:h-8 w-full bg-patties-awning border-t-2 border-b-2 border-[#0047AB]" />
            <div className="h-3 w-full awning-scallop opacity-95" />
          </div>
        </section>

        {/* Lista Interativa de Perguntas e Respostas */}
        <section className="py-12 sm:py-16 bg-[#F8F7F3]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-14">
            <FaqAccordion />

            {/* Bloco Final de Atendimento ("Não encontrou o que procurava?") */}
            <div className="space-y-6 pt-4">
              <ScrollReveal direction="up" delay={0}>
                <div className="text-center space-y-2 max-w-xl mx-auto">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border-2 border-[#0047AB] shadow-[2px_2px_0px_#0047AB] text-[11px] font-extrabold uppercase tracking-wider text-[#0047AB]">
                    <Clock className="w-3.5 h-3.5 text-[#D92B2B]" />
                    <span>Atendimento Todos os Dias • 11h às 23h</span>
                  </span>
                  <h2 className="font-display font-black text-3xl sm:text-4xl text-[#0047AB] leading-tight">
                    Não encontrou o que procurava?
                  </h2>
                  <p className="text-sm sm:text-base text-[#0B192C]/80 font-medium">
                    Entre em contato pelos nossos canais. Horário de atendimento:
                    todos os dias, das 11h às 23h.
                  </p>
                </div>
              </ScrollReveal>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Card WhatsApp Oficial */}
                <ScrollReveal direction="up" delay={100} className="h-full">
                  <RetroMotionCard className="bg-white border-2 border-[#0047AB] rounded-2xl p-6 sm:p-7 shadow-[4px_4px_0px_#0047AB] flex flex-col justify-between gap-6 h-full">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-3">
                        <span className="w-11 h-11 rounded-xl bg-[#16A34A] text-white border-2 border-[#0047AB] shadow-[2px_2px_0px_#0047AB] flex items-center justify-center">
                          <MessageCircle className="w-5 h-5" strokeWidth={2.3} />
                        </span>
                        <span className="px-2.5 py-1 rounded-full bg-[#16A34A]/15 text-[#15803D] border border-[#16A34A]/40 text-[11px] font-extrabold uppercase tracking-wider">
                          WhatsApp Oficial
                        </span>
                      </div>

                      <h3 className="font-display font-black text-2xl text-[#0047AB] leading-snug">
                        Fale com a gente pelo WhatsApp
                      </h3>
                      <p className="text-sm text-[#0B192C]/85 font-medium">
                        Nossos especialistas irão te ajudar.
                      </p>
                      <p className="inline-block font-display font-bold text-base text-[#0B192C] bg-[#F8F7F3] border border-[#0047AB]/40 rounded-lg px-3 py-1.5">
                        +55 11 94368-6213
                      </p>
                    </div>

                    <RetroMotionAnchor
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#F5B800] text-[#0B192C] font-extrabold text-sm py-3 px-5 rounded-xl border-2 border-[#0047AB] shadow-[4px_4px_0px_#0047AB]"
                    >
                      <MessageCircle className="w-4 h-4 text-[#15803D]" />
                      <span>Chamar no WhatsApp</span>
                      <ExternalLink className="w-4 h-4 text-[#0047AB]" />
                    </RetroMotionAnchor>
                  </RetroMotionCard>
                </ScrollReveal>

                {/* Card E-mail de Atendimento */}
                <ScrollReveal direction="up" delay={200} className="h-full">
                  <RetroMotionCard className="bg-white border-2 border-[#0047AB] rounded-2xl p-6 sm:p-7 shadow-[4px_4px_0px_#0047AB] flex flex-col justify-between gap-6 h-full">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-3">
                        <span className="w-11 h-11 rounded-xl bg-[#0047AB] text-white border-2 border-[#0047AB] shadow-[2px_2px_0px_#F5B800] flex items-center justify-center">
                          <Mail className="w-5 h-5 text-[#F5B800]" strokeWidth={2.3} />
                        </span>
                        <span className="px-2.5 py-1 rounded-full bg-[#F8F7F3] text-[#0047AB] border border-[#0047AB]/40 text-[11px] font-extrabold uppercase tracking-wider">
                          E-mail Oficial
                        </span>
                      </div>

                      <h3 className="font-display font-black text-2xl text-[#0047AB] leading-snug">
                        Envie um e-mail
                      </h3>
                      <p className="text-sm text-[#0B192C]/85 font-medium">
                        Envie sua dúvida de forma rápida e prática.
                      </p>
                      <p className="inline-block font-display font-bold text-sm sm:text-base text-[#0B192C] bg-[#F8F7F3] border border-[#0047AB]/40 rounded-lg px-3 py-1.5 break-all">
                        atendimento@eatopia.com.br
                      </p>
                    </div>

                    <RetroMotionAnchor
                      href="mailto:atendimento@eatopia.com.br"
                      className="btn-retro-mustard w-full inline-flex items-center justify-center gap-2 bg-[#0047AB] text-white font-extrabold text-sm py-3 px-5 rounded-xl border-2 border-[#0047AB] shadow-[4px_4px_0px_#F5B800]"
                    >
                      <Mail className="w-4 h-4 text-[#F5B800]" />
                      <span>Enviar E-mail</span>
                    </RetroMotionAnchor>
                  </RetroMotionCard>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <BackToTopButton />
    </div>
  );
}
