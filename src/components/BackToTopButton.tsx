"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { TACTILE_SPRING } from "./MotionPrimitives";

export function BackToTopButton() {
  const [visible, setVisible] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Voltar ao topo"
          title="Voltar ao topo"
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.9 }}
          whileHover={prefersReduced ? undefined : { x: -2, y: -2 }}
          whileTap={prefersReduced ? undefined : { x: 2, y: 2 }}
          transition={TACTILE_SPRING}
          className="btn-retro-tactile btn-retro-mustard fixed bottom-6 right-6 z-50 inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#0047AB] text-white border-2 border-[#0B192C] shadow-[3px_3px_0px_#F5B800] cursor-pointer hover:bg-[#003582]"
        >
          <ArrowUp className="w-5 h-5" strokeWidth={2.75} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
