"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MOTION_DURATIONS, MOTION_EASINGS, VIEWPORT_ONCE } from "@/lib/motion";

interface ScanRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  showBeam?: boolean;
}

export function ScanReveal({
  children,
  className = "",
  delay = 0,
  showBeam = true,
}: ScanRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: MOTION_DURATIONS.base, delay }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <motion.div
        initial={{ clipPath: "inset(0 0 100% 0)", opacity: 0.35 }}
        whileInView={{ clipPath: "inset(0 0 0% 0)", opacity: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{
          duration: MOTION_DURATIONS.reveal,
          delay,
          ease: MOTION_EASINGS.outExpo,
        }}
      >
        {children}
      </motion.div>

      {showBeam && (
        <motion.div
          aria-hidden="true"
          initial={{ top: "0%", opacity: 0 }}
          whileInView={{ top: ["0%", "100%"], opacity: [0, 0.95, 0] }}
          viewport={VIEWPORT_ONCE}
          transition={{
            duration: MOTION_DURATIONS.reveal,
            delay,
            ease: MOTION_EASINGS.outExpo,
          }}
          className="pointer-events-none absolute right-0 left-0 z-30 h-[2px] bg-gradient-to-r from-transparent via-[#69B342] to-transparent shadow-[0_0_16px_rgba(105,179,66,0.9)]"
        />
      )}
    </div>
  );
}
