"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, Cpu } from "lucide-react";
import { MagneticButton } from "@/components/atoms/MagneticButton";
import { DecodeText } from "@/components/atoms/DecodeText";
import { HudGridOverlay } from "@/components/atoms/HudGridOverlay";
import { MOTION_DURATIONS, MOTION_EASINGS } from "@/lib/motion";
import type { PageSectionView } from "@/types";

const HeroCanvas3D = dynamic(
  () =>
    import("@/components/organisms/HeroCanvas3D").then(
      (mod) => mod.HeroCanvas3D
    ),
  { ssr: false }
);

export function HeroSection({
  shortName,
  fullName,
  heroSubtitle,
  heroCyclingWords,
  primaryCtaLabel,
  primaryCtaTarget,
  secondaryCtaLabel,
  secondaryCtaTarget,
  section,
}: {
  shortName: string;
  fullName: string;
  heroSubtitle: string;
  heroCyclingWords: string[];
  primaryCtaLabel: string;
  primaryCtaTarget: string;
  secondaryCtaLabel: string;
  secondaryCtaTarget: string;
  section?: PageSectionView;
}) {
  const words =
    heroCyclingWords.length > 0 ? heroCyclingWords : ["Sistem."];
  const [wordIndex, setWordIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  const headlineLines = fullName.trim()
    ? fullName.trim().split(/\s+/)
    : ["INITIAL", "DHIQ", "SKALALOKA"];

  useEffect(() => {
    if (prefersReduced || words.length <= 1) return;
    const timer = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % words.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [prefersReduced, words.length]);

  const activeWord = words[wordIndex % words.length];
  const badgeEyebrow = section?.eyebrow || "BUILD × SUPPLY";
  const subtitle = heroSubtitle || section?.body;
  const resolvedPrimaryLabel = primaryCtaLabel || section?.ctaLabel || "Konsultasi Proyek";
  const resolvedPrimaryHref = primaryCtaTarget || section?.ctaTarget || "/#contact";
  const resolvedSecondaryLabel = secondaryCtaLabel || "Lihat Portofolio";
  const resolvedSecondaryHref = secondaryCtaTarget || "/#works";

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16">
      <HudGridOverlay />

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
          transition={{ duration: MOTION_DURATIONS.reveal, ease: MOTION_EASINGS.outExpo }}
          className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-[#69B342]/35 bg-[#121512]/85 px-4 py-1.5 backdrop-blur-md"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#69B342] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#69B342]" />
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#D9EAD0]">
            {shortName} — {badgeEyebrow}
          </span>
        </motion.div>

        <h1 className="font-display text-5xl font-bold leading-[0.94] tracking-tight text-[#F4F7F3] sm:text-7xl lg:text-[6.25rem]">
          {headlineLines.map((word, idx) => (
            <span key={`${word}-${idx}`} className="block overflow-hidden pb-1">
              <motion.span
                className={`block ${
                  idx === headlineLines.length - 1
                    ? "text-[#69B342]"
                    : "text-[#F4F7F3]"
                }`}
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{
                  duration: 0.85,
                  delay: 0.12 + idx * 0.09,
                  ease: MOTION_EASINGS.outExpo,
                }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        {/* Dual-Core Cycling Telemetry Bar */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: MOTION_DURATIONS.reveal, delay: 0.34, ease: MOTION_EASINGS.outExpo }}
          className="mt-7 inline-flex flex-wrap items-center gap-3 rounded-2xl border border-white/[0.08] bg-[#121512]/75 px-4 py-2.5 backdrop-blur-md"
        >
          <Cpu className="h-4 w-4 text-[#69B342]" />
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#9D9D9D]">
            CORE CAPABILITY //
          </span>
          <DecodeText
            key={activeWord}
            text={activeWord}
            durationMs={420}
            triggerOnce={false}
            className="min-w-[14ch] font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#69B342] sm:text-sm"
          />
        </motion.div>

        <div className="mt-8 grid gap-8 md:grid-cols-12 md:items-end">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.42, ease: MOTION_EASINGS.outExpo }}
            className="text-base leading-relaxed text-[#9D9D9D] sm:text-lg md:col-span-6"
          >
            {subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.52, ease: MOTION_EASINGS.outExpo }}
            className="flex flex-wrap items-center gap-4 md:col-span-6 md:justify-end"
          >
            <MagneticButton href={resolvedSecondaryHref} variant="primary">
              {resolvedSecondaryLabel}
              <ArrowDownRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton href={resolvedPrimaryHref} variant="outline">
              {resolvedPrimaryLabel}
            </MagneticButton>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-14 flex items-center gap-4"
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
