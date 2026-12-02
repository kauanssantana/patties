import React from "react";
import Image from "next/image";
import { Camera } from "lucide-react";
import { GALLERY_PHOTOS } from "@/data/patties";
import {
  GalleryParallaxColumn,
  GalleryParallaxGrid,
  GalleryPhotoCard,
} from "./MotionPrimitives";
import { ScrollReveal } from "./ScrollReveal";

export function GalleryStripSection() {
  return (
    <section
      id="galeria"
      className="scroll-mt-24 py-12 sm:py-20 bg-[#F8F7F3] border-y-2 border-[#0047AB] relative overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Cabeçalho da Faixa */}
        <ScrollReveal direction="up" delay={0}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div className="space-y-2.5 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5B800] text-[#0B192C] border-2 border-[#0047AB] shadow-[2px_2px_0px_#0047AB] text-[11px] sm:text-xs font-extrabold uppercase tracking-wider">
                <Camera className="w-3.5 h-3.5 text-[#0047AB] shrink-0" />
                <span>Making Burgers Like Old Times!</span>
              </span>
              <h2 className="font-display font-black text-2xl sm:text-4xl text-[#0047AB] leading-tight">
                A vida real das nossas Portinhas em 5 cliques.
              </h2>
            </div>

            <p className="text-sm font-semibold text-[#0B192C]/80 max-w-sm">
              Sem filtro de plástico e sem pose: do toldo listrado na calçada ao
              saquinho quentinho no banco da praça.
            </p>
          </div>
        </ScrollReveal>

        {/* Galeria das 5 Fotos Reais com Paralaxe Alternado no Desktop (lg:) e Hover Tátil */}
        <GalleryParallaxGrid className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-5 py-1 lg:py-4">
          {GALLERY_PHOTOS.map((photo, index) => {
            const isLast = index === GALLERY_PHOTOS.length - 1;
            return (
              <GalleryParallaxColumn
                key={photo.id}
                index={index}
                className={
                  isLast
                    ? "col-span-2 w-full max-w-[52%] mx-auto lg:col-span-1 lg:max-w-none h-full"
                    : "h-full"
                }
              >
                <ScrollReveal
                  direction="left"
                  delay={index * 100}
                  className="h-full"
                >
                  <GalleryPhotoCard
                    index={index}
                    className="group card-retro-tactile bg-white border-2 border-[#0047AB] rounded-xl sm:rounded-2xl p-2 sm:p-3 shadow-[3px_3px_0px_#0047AB] sm:shadow-[4px_4px_0px_#0047AB] flex flex-col justify-between h-full cursor-pointer"
                  >
                    <div>
                      <div className="relative aspect-[345/460] w-full overflow-hidden rounded-lg sm:rounded-xl border-2 border-[#0047AB] bg-[#F8F7F3]">
                        <Image
                          src={photo.imageSrc}
                          alt={photo.imageAlt}
                          fill
                          sizes="(max-width: 1024px) 50vw, 20vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="absolute top-1.5 left-1.5 sm:top-2.5 sm:left-2.5 px-2 sm:px-2.5 py-0.5 rounded-full bg-[#0047AB] text-white border border-white text-[9px] sm:text-[10px] font-extrabold uppercase tracking-wider whitespace-nowrap max-w-[88%] truncate">
                          {photo.tag}
                        </span>
                      </div>

                      <figcaption className="pt-2 sm:pt-3 px-0.5 sm:px-1 space-y-1">
                        <h3 className="font-display font-black text-sm sm:text-base text-[#0047AB] leading-snug">
                          {photo.title}
                        </h3>
                        <p className="text-[11px] sm:text-xs font-medium text-[#0B192C]/80 leading-relaxed">
                          {photo.caption}
                        </p>
                      </figcaption>
                    </div>
                  </GalleryPhotoCard>
                </ScrollReveal>
              </GalleryParallaxColumn>
            );
          })}
        </GalleryParallaxGrid>
      </div>
    </section>
  );
}
