import React from "react";
import Image from "next/image";
import { HERO_PHOTO_SLOTS, type HeroPhotoSlot } from "@/data/patties";

function SlotIllustration({ id }: { id: HeroPhotoSlot["id"] }) {
  switch (id) {
    case "fachada-toldo":
      return (
        <div className="w-full h-full flex flex-col justify-between bg-[#F3F7FC]">
          {/* Toldo listrado azul e branco */}
          <div className="h-14 sm:h-16 w-full bg-patties-awning-clean border-b border-[#0047AB]/30" />
          <div className="flex-1 flex flex-col items-center justify-center px-4 py-6">
            <svg
              viewBox="0 0 120 140"
              className="w-24 sm:w-28 h-auto text-[#0047AB]"
              fill="none"
              aria-hidden="true"
            >
              <rect
                x="18"
                y="24"
                width="84"
                height="96"
                rx="2"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <path
                d="M18 46H102M42 46V120M78 46V120"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <rect
                x="48"
                y="62"
                width="24"
                height="24"
                rx="12"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <path
                d="M10 120H110"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      );

    case "balcao-chapa":
      return (
        <div className="w-full h-full flex items-center justify-center bg-[#FFFFFF] px-4 py-6">
          <svg
            viewBox="0 0 120 140"
            className="w-24 sm:w-28 h-auto text-[#0047AB]"
            fill="none"
            aria-hidden="true"
          >
            {/* Chapa e espátula */}
            <path
              d="M28 42C28 32 34 26 34 18M60 38C60 28 66 22 66 14M92 42C92 32 98 26 98 18"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <rect
              x="22"
              y="66"
              width="76"
              height="10"
              rx="5"
              fill="#0047AB"
              fillOpacity="0.1"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            <rect
              x="14"
              y="84"
              width="92"
              height="34"
              rx="3"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            <path
              d="M14 96H106"
              stroke="currentColor"
              strokeWidth="1.3"
            />
            <circle cx="34" cy="108" r="3" stroke="currentColor" strokeWidth="1.4" />
            <circle cx="60" cy="108" r="3" stroke="currentColor" strokeWidth="1.4" />
            <circle cx="86" cy="108" r="3" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </div>
      );

    case "maquina-refri":
      return (
        <div className="w-full h-full flex items-center justify-center bg-[#F3F7FC] px-4 py-6">
          <svg
            viewBox="0 0 120 140"
            className="w-24 sm:w-28 h-auto text-[#0047AB]"
            fill="none"
            aria-hidden="true"
          >
            <rect
              x="24"
              y="18"
              width="72"
              height="104"
              rx="6"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            <rect
              x="34"
              y="28"
              width="52"
              height="24"
              rx="2"
              fill="#0047AB"
              fillOpacity="0.08"
              stroke="currentColor"
              strokeWidth="1.4"
            />
            <path
              d="M42 52V70M60 52V70M78 52V70"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <rect
              x="34"
              y="88"
              width="52"
              height="22"
              rx="2"
              stroke="currentColor"
              strokeWidth="1.4"
            />
            <path
              d="M52 72H68L65 88H55L52 72Z"
              stroke="currentColor"
              strokeWidth="1.4"
            />
          </svg>
        </div>
      );

    case "burger-batatas":
      return (
        <div className="w-full h-full flex items-center justify-center bg-[#FFFFFF] px-4 py-6">
          <svg
            viewBox="0 0 120 140"
            className="w-24 sm:w-28 h-auto text-[#0047AB]"
            fill="none"
            aria-hidden="true"
          >
            {/* Burger ultra-smashed */}
            <path
              d="M22 66C22 44 98 44 98 66H22Z"
              fill="#0047AB"
              fillOpacity="0.08"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path
              d="M16 74H104"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M24 81L44 87L62 80L82 88L96 81"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M16 93H104"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M24 100H96C96 112 24 112 24 100Z"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            {/* Crinkle fries */}
            <path
              d="M38 22L40 36M52 18L53 34M68 18L67 34M82 22L80 36"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      );

    case "clima-de-rua":
    default:
      return (
        <div className="w-full h-full flex items-center justify-center bg-[#F3F7FC] px-4 py-6">
          <svg
            viewBox="0 0 120 140"
            className="w-24 sm:w-28 h-auto text-[#0047AB]"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="42" cy="48" r="10" stroke="currentColor" strokeWidth="1.6" />
            <circle cx="78" cy="48" r="10" stroke="currentColor" strokeWidth="1.6" />
            <path
              d="M24 98C24 76 60 76 60 98M60 98C60 76 96 76 96 98"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d="M14 114H106"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d="M52 24H68"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      );
  }
}

export function HeroSection() {
  return (
    <section
      id="topo"
      aria-label="Galeria editorial Patties"
      className="w-full bg-white border-b border-[#0047AB]/15"
    >
      {/* Faixa horizontal de largura total dividida em 5 fotos verticais */}
      <div className="w-full grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-x divide-y lg:divide-y-0 divide-[#0047AB]/15">
        {HERO_PHOTO_SLOTS.map((slot, idx) => (
          <figure
            key={slot.id}
            data-photo-slot={slot.id}
            className={`group relative flex flex-col justify-between aspect-[3/4] overflow-hidden bg-white ${
              idx === 4 ? "col-span-2 sm:col-span-1" : ""
            }`}
          >
            {slot.imageSrc ? (
              <Image
                src={slot.imageSrc}
                alt={slot.imageAlt}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                priority={idx < 3}
              />
            ) : (
              <div className="relative flex-1 flex flex-col">
                <SlotIllustration id={slot.id} />
              </div>
            )}

            {/* Metadado editorial limpo na base do slot */}
            <figcaption className="relative z-10 bg-white/95 backdrop-blur-xs border-t border-[#0047AB]/15 px-4 py-3.5">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#0047AB]">
                  {slot.index} • {slot.title}
                </span>
                <span className="text-[10px] font-medium text-[#475569]">
                  {slot.aspectHint}
                </span>
              </div>
              <p className="text-xs text-[#1E293B] leading-snug">
                {slot.caption}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
