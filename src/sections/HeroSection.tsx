"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDownRight, Sparkles } from "lucide-react";
import { MagneticButton } from "@/components/atoms/MagneticButton";
import { COMPANY_INFO } from "@/data/company";

const HeroCanvas3D = dynamic(
  () =>
    import("@/components/organisms/HeroCanvas3D").then(
      (mod) => mod.HeroCanvas3D
    ),
  { ssr: false }
);

const HEADLINE_LINES = ["INITIAL", "DHIQ", "SKALALOKA"];

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16">
      {/* Atmospheric Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[540px] w-[780px] -translate-x-1/2 rounded-full bg-[#69B342]/12 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] bottom-[-10%] h-[420px] w-[420px] rounded-full bg-[#7CBA5B]/10 blur-[120px]"
      />

      {/* Interactive 3D WebGL Background */}
      <HeroCanvas3D />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-[#69B342]/30 bg-[#121512]/80 px-4 py-1.5 backdrop-blur-md"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#69B342]" />
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#D9EAD0]">
            {COMPANY_INFO.shortName} — Digital & Motion Studio
          </span>
        </motion.div>

        <h1 className="font-display text-5xl font-bold leading-[0.94] tracking-tight text-[#F4F7F3] sm:text-7xl lg:text-[6.25rem]">
          {HEADLINE_LINES.map((word, idx) => (
            <span key={word} className="block overflow-hidden pb-1">
              <motion.span
                className={`block ${
                  idx === 2 ? "text-[#69B342]" : "text-[#F4F7F3]"
                }`}
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{
                  duration: 0.85,
                  delay: 0.12 + idx * 0.09,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        <div className="mt-10 grid gap-8 md:grid-cols-12 md:items-end">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="text-base leading-relaxed text-[#9D9D9D] sm:text-lg md:col-span-6"
          >
            {COMPANY_INFO.heroSubtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-4 md:col-span-6 md:justify-end"
          >
            <MagneticButton href="/#works" variant="primary">
              Explore Selected Works
              <ArrowDownRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton href="/#contact" variant="outline">
              Let&apos;s Collaborate
            </MagneticButton>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-16 flex items-center gap-4"
        >
          <div className="relative h-[1px] w-16 overflow-hidden bg-white/15">
            <motion.div
              className="absolute inset-y-0 left-0 w-1/2 bg-[#69B342]"
              animate={{ x: ["-100%", "200%"] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            />
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#9D9D9D]">
            Scroll to discover
          </span>
        </motion.div>
      </div>
    </section>
  );
}
