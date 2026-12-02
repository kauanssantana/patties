"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Bike,
  ChevronDown,
  Clock,
  Info,
  MapPin,
  UtensilsCrossed,
} from "lucide-react";
import { RetroMotionLink } from "./MotionPrimitives";
import { ScrollReveal } from "./ScrollReveal";

interface FaqEntry {
  id: string;
  question: string;
  content: React.ReactNode;
}

const PHYSICAL_LOCATIONS = [
  {
    name: "Pinheiros",
    address: "R. dos Pinheiros, 476 – Pinheiros, São Paulo – CEP 05422-000",
  },
  {
    name: "Brooklin",
    address: "R. Flórida, 1420 – Cidade Monções, São Paulo – CEP 04565-001",
  },
  {
    name: "Shopping Eldorado",
    address:
      "Av. Rebouças, 3970, Shopping Eldorado, 3º piso – Pinheiros, São Paulo – CEP 05402-600",
  },
  {
    name: "Shopping SP Market",
    address: "Av. das Nações Unidas, 22540 – Jurubatuba, São Paulo – SP",
  },
  {
    name: "Shopping Tamboré",
    address:
      "Av. Piracema, 669, Shopping Tamboré, Térreo – Alameda Gourmet – Tamboré, Barueri – SP – CEP 06460-030",
  },
  {
    name: "Shopping Taboão",
    address:
      "Av. Taboão da Serra, 2643, Shopping Taboão, Jardim Monte Alegre – Taboão da Serra – SP – CEP 06768-200",
  },
  {
    name: "Aeroporto de Guarulhos (Terminal 2)",
    address:
      "Rua interna do Aeroporto Internacional de Guarulhos, s/nº – Cumbica, Guarulhos – SP, 07190-100 – Terminal 2",
    note: "Só é possível consumir na unidade após o embarque no Terminal 2.",
  },
];

const IFOOD_SUPPORT_STEPS = [
  "Clique em Pedidos (no rodapé do app)",
  "Clique em Pedido em Andamento",
  "Clique em Ajuda",
  "Depois em Outros assuntos",
  "E por último clique em Meu problema não está aqui",
];

function IfoodStepsBox() {
  return (
    <div className="bg-[#F8F7F3] border-2 border-[#0047AB] rounded-xl p-4 space-y-2.5">
      <p className="text-xs font-extrabold uppercase tracking-wider text-[#0047AB]">
        Passo a passo no aplicativo do iFood:
      </p>
      <p className="text-xs sm:text-sm font-bold text-[#0B192C] leading-relaxed">
        {IFOOD_SUPPORT_STEPS.map((step, idx) => (
          <React.Fragment key={step}>
            <span className="inline-block bg-white border border-[#0047AB]/40 rounded-md px-2 py-0.5 my-0.5">
              {step}
            </span>
            {idx < IFOOD_SUPPORT_STEPS.length - 1 && (
              <span className="mx-1.5 text-[#D92B2B] font-black">&gt;</span>
            )}
          </React.Fragment>
        ))}
      </p>
    </div>
  );
}

const FAQ_ENTRIES: FaqEntry[] = [
  {
    id: "comprar-cardapio",
    question: "Por onde comprar e consultar o cardápio?",
    content: (
      <div className="space-y-4">
        <p>
          Através da nossa loja oficial no iFood, onde você confere os produtos
          disponíveis na sua região e acompanha o pedido em tempo real.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <RetroMotionLink
            href="/cardapio"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#F8F7F3] text-[#0047AB] border-2 border-[#0047AB] shadow-[3px_3px_0px_#0047AB] text-xs sm:text-sm font-extrabold"
          >
            <UtensilsCrossed className="w-4 h-4 text-[#D92B2B]" />
            <span>Ver Cardápio no Site</span>
          </RetroMotionLink>
          <RetroMotionLink
            href="/delivery"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#F5B800] text-[#0B192C] border-2 border-[#0047AB] shadow-[3px_3px_0px_#0047AB] text-xs sm:text-sm font-extrabold"
          >
            <Bike className="w-4 h-4 text-[#0047AB]" />
            <span>Ver Lojas no iFood</span>
          </RetroMotionLink>
        </div>
      </div>
    ),
  },
  {
    id: "retirar-consumir-local",
    question: "Posso retirar ou consumir no local?",
    content: (
      <div className="space-y-4">
        <p>
          Ficaríamos extremamente felizes de recebê-los! Confira os endereços
          das nossas Portinhas físicas:
        </p>

        <ul className="grid sm:grid-cols-2 gap-3">
          {PHYSICAL_LOCATIONS.map((loc) => (
            <li
              key={loc.name}
              className="bg-[#F8F7F3] border border-[#0047AB]/35 rounded-xl p-3.5 space-y-1"
            >
              <p className="font-display font-black text-sm text-[#0047AB] flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#D92B2B] shrink-0" />
                <span>{loc.name}</span>
              </p>
              <p className="text-xs sm:text-sm text-[#0B192C]/85 leading-relaxed">
                {loc.address}
              </p>
              {loc.note && (
                <p className="text-xs italic font-semibold text-[#0047AB]">
                  ({loc.note})
                </p>
              )}
            </li>
          ))}
        </ul>

        <div className="bg-[#F5B800]/25 border-2 border-[#0047AB] rounded-xl p-4 flex items-start gap-3">
          <Info className="w-5 h-5 text-[#0047AB] shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm font-bold text-[#0B192C]">
            Já nos HUBs exclusivos de delivery, não é possível consumir ou fazer
            retirada no local.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: "horarios-delivery",
    question: "Quais nossos horários de funcionamento do delivery?",
    content: (
      <div className="space-y-4">
        <div className="bg-[#F8F7F3] border border-[#0047AB]/35 rounded-xl p-4 flex items-start gap-3">
          <Clock className="w-5 h-5 text-[#0047AB] shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#0047AB]">
              Horário Padrão
            </p>
            <p className="text-sm sm:text-base font-bold text-[#0B192C]">
              Todos os dias, das <strong>11h às 23h</strong>.
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#0047AB]">
            Horários Especiais por Unidade:
          </p>
          <ul className="space-y-2 text-sm text-[#0B192C]/90">
            <li className="flex items-start gap-2">
              <span className="w-2 h-2 rounded-full bg-[#F5B800] border border-[#0047AB] mt-2 shrink-0" />
              <span>
                <strong>Unidade Rebouças:</strong> sexta a domingo até{" "}
                <strong>00h45</strong>
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-2 h-2 rounded-full bg-[#F5B800] border border-[#0047AB] mt-2 shrink-0" />
              <span>
                <strong>
                  Unidades Bandeirantes, Santana, Campinas e Vila Madalena:
                </strong>{" "}
                sexta a domingo até <strong>01h</strong>
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-2 h-2 rounded-full bg-[#F5B800] border border-[#0047AB] mt-2 shrink-0" />
              <span>
                <strong>Unidade Alphaville:</strong> segunda a sábado das{" "}
                <strong>11h às 22h</strong>; aos domingos até{" "}
                <strong>21h30</strong>
              </span>
            </li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    id: "endereco-errado",
    question: "Fiz o pedido em um endereço errado, e agora?",
    content: (
      <div className="space-y-4">
        <p>
          <strong className="text-[#0047AB]">
            Pedido realizado pelo iFood:
          </strong>{" "}
          Como dependemos 100% dos entregadores fornecidos pela plataforma
          parceira iFood e por motivos de segurança dos nossos clientes, a
          alteração de endereço só pode ser feita junto ao suporte do
          aplicativo.
        </p>

        <IfoodStepsBox />

        <p>
          Escreva sua necessidade de alteração de endereço e aguarde a
          transferência para o chat do iFood, onde um atendente fará essa
          atualização para você.
        </p>
      </div>
    ),
  },
  {
    id: "cancelar-pedido",
    question:
      "Houve um imprevisto e preciso cancelar meu pedido, o que devo fazer?",
    content: (
      <div className="space-y-4">
        <p>
          <strong className="text-[#0047AB]">
            Pedido realizado pelo iFood:
          </strong>{" "}
          Assim como a alteração do endereço, o cancelamento também precisa ser
          realizado junto ao suporte do cliente dentro da plataforma iFood por
          questão de segurança.
        </p>

        <IfoodStepsBox />

        <p>
          Preencha o formulário com o motivo da solicitação de cancelamento do
          pedido e aguarde a transferência para o chat do iFood para que um
          atendente conclua o cancelamento.
        </p>
      </div>
    ),
  },
];

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ENTRIES[0].id);
  const prefersReduced = useReducedMotion();

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="space-y-4">
      {FAQ_ENTRIES.map((item, idx) => {
        const isOpen = openId === item.id;
        return (
          <ScrollReveal key={item.id} direction="up" delay={idx * 90}>
            <div className="bg-white border-2 border-[#0047AB] rounded-2xl shadow-[4px_4px_0px_#0047AB] overflow-hidden transition-shadow duration-200 hover:shadow-[6px_6px_0px_#0047AB]">
              <button
                type="button"
                onClick={() => toggleItem(item.id)}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${item.id}`}
                id={`faq-trigger-${item.id}`}
                className="w-full px-5 sm:px-7 py-5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#F8F7F3]/70 transition-colors"
              >
                <div className="flex items-center gap-3.5">
                  <span className="shrink-0 w-8 h-8 rounded-lg bg-[#F5B800] text-[#0B192C] border-2 border-[#0047AB] font-display font-black text-sm flex items-center justify-center">
                    {idx + 1}
                  </span>
                  <span className="font-display font-black text-lg sm:text-xl text-[#0047AB] leading-snug">
                    {item.question}
                  </span>
                </div>

                <motion.span
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={
                    prefersReduced
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 360, damping: 26 }
                  }
                  className={`shrink-0 w-9 h-9 rounded-xl border-2 border-[#0047AB] flex items-center justify-center transition-colors duration-200 ${
                    isOpen
                      ? "bg-[#0047AB] text-white"
                      : "bg-[#F8F7F3] text-[#0047AB]"
                  }`}
                >
                  <ChevronDown className="w-5 h-5" strokeWidth={2.5} />
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`faq-panel-${item.id}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${item.id}`}
                    initial={
                      prefersReduced
                        ? { opacity: 1 }
                        : { height: 0, opacity: 0 }
                    }
                    animate={{ height: "auto", opacity: 1 }}
                    exit={
                      prefersReduced
                        ? { opacity: 0 }
                        : { height: 0, opacity: 0 }
                    }
                    transition={{
                      duration: prefersReduced ? 0 : 0.32,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 sm:px-7 pb-6 pt-4 border-t-2 border-dashed border-[#0047AB]/25 text-sm sm:text-base text-[#0B192C]/90 font-medium leading-relaxed">
                      {item.content}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </ScrollReveal>
        );
      })}
    </div>
  );
}
