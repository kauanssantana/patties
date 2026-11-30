"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Voltar ao topo"
      title="Voltar ao topo"
      className={`fixed bottom-6 right-6 z-50 inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#0047AB] text-white border-2 border-[#0B192C] shadow-[3px_3px_0px_#F5B800] cursor-pointer transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#003582] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none ${
        visible
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      <ArrowUp className="w-5 h-5" strokeWidth={2.75} />
    </button>
  );
}
