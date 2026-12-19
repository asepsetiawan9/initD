"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

interface HudGridOverlayProps {
  className?: string;
}

export function HudGridOverlay({ className = "" }: HudGridOverlayProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-24, 24]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <motion.div
        style={prefersReduced ? undefined : { y }}
        className="bg-hud-grid absolute -inset-12 opacity-60"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#090B09] via-transparent to-[#090B09]" />
    </div>
  );
}
