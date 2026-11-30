import React from "react";
import Image from "next/image";
import { Camera } from "lucide-react";
import { GALLERY_PHOTOS } from "@/data/patties";

export function GalleryStripSection() {
  return (
    <section
      id="galeria"
      className="scroll-mt-24 py-14 sm:py-20 bg-[#F8F7F3] border-y-2 border-[#0047AB] relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Cabeçalho da Faixa */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="space-y-2.5 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5B800] text-[#0B192C] border-2 border-[#0047AB] shadow-[2px_2px_0px_#0047AB] text-xs font-extrabold uppercase tracking-wider">
              <Camera className="w-3.5 h-3.5 text-[#0047AB]" />
              Making Burgers Like Old Times!
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-[#0047AB] leading-tight">
              A vida real das nossas Portinhas em 5 cliques.
            </h2>
          </div>

          <p className="text-sm font-semibold text-[#0B192C]/80 max-w-sm">
            Sem filtro de plástico e sem pose: do toldo listrado na calçada ao
            saquinho quentinho no banco da praça.
          </p>
        </div>

        {/* Galeria das 5 Fotos Reais em Molduras Polaroid / Filme Retrô */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {GALLERY_PHOTOS.map((photo) => (
            <figure
              key={photo.id}
              className={`group bg-white border-2 border-[#0047AB] rounded-2xl p-3 shadow-[4px_4px_0px_#0047AB] transition-all duration-300 hover:-translate-y-1 hover:rotate-0 flex flex-col justify-between ${photo.tiltClass}`}
            >
              <div>
                <div className="relative aspect-[345/460] w-full overflow-hidden rounded-xl border-2 border-[#0047AB] bg-[#F8F7F3]">
                  <Image
                    src={photo.imageSrc}
                    alt={photo.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#0047AB] text-white border border-white text-[10px] font-extrabold uppercase tracking-wider whitespace-nowrap">
                    {photo.tag}
                  </span>
                </div>

                <figcaption className="pt-3 px-1 space-y-1">
                  <h3 className="font-display font-black text-base text-[#0047AB] leading-snug">
                    {photo.title}
                  </h3>
                  <p className="text-xs font-medium text-[#0B192C]/80 leading-relaxed">
                    {photo.caption}
                  </p>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
