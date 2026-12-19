"use client";

import { motion } from "framer-motion";
import {
  Camera,
  Laptop,
  Network,
  Printer,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";
import type {
  PageSectionView,
  ProcurementCategoryItem,
  ProcurementStageItem,
} from "@/types";
import { DecodeText } from "@/components/atoms/DecodeText";
import { ScanReveal } from "@/components/atoms/ScanReveal";
import { ViewfinderFrame } from "@/components/atoms/ViewfinderFrame";
import { HudGridOverlay } from "@/components/atoms/HudGridOverlay";
import { MagneticButton } from "@/components/atoms/MagneticButton";
import { MOTION_DURATIONS, MOTION_EASINGS, VIEWPORT_ONCE } from "@/lib/motion";

const CATEGORY_ICON: Record<string, typeof Camera> = {
  "cctv-surveillance": Camera,
  "compute-workstation": Laptop,
  "network-fiber": Network,
  "office-peripherals": Printer,
};

export function ProcurementSection({
  categories,
  stages,
  schemes,
  section,
  orderLabel = "03",
}: {
  categories: ProcurementCategoryItem[];
  stages: ProcurementStageItem[];
  schemes: Array<{ name: string; detail: string }>;
  section?: PageSectionView;
  orderLabel?: string;
}) {
  return (
    <section
      id="procurement"
      className="relative overflow-hidden border-t border-white/[0.06] py-28 sm:py-36"
    >
      <HudGridOverlay className="opacity-45" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <ScanReveal>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#69B342]" />
              <DecodeText
                text={`${orderLabel} / ${section?.eyebrow || "Supply & Infrastructure"}`}
                className="font-mono text-xs uppercase tracking-[0.24em] text-[#69B342]"
              />
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#F4F7F3] sm:text-5xl">
              {section?.heading || "Pengadaan Barang & Jasa IT"}
            </h2>
          </ScanReveal>

          <p className="max-w-lg text-sm leading-relaxed text-[#9D9D9D] sm:text-base">
            {section?.body ||
              "Layanan pengadaan perangkat keras, CCTV, jaringan, dan perlengkapan digital instansi dari survei titik hingga serah terima resmi."}
          </p>
        </div>

        {/* Supply Category Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category, idx) => {
            const Icon = CATEGORY_ICON[category.id] ?? ShieldCheck;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: MOTION_DURATIONS.reveal,
                  delay: idx * 0.08,
                  ease: MOTION_EASINGS.outExpo,
                }}
              >
                <ViewfinderFrame
                  codeLabel={category.code}
                  className="h-full rounded-3xl border border-white/[0.08] bg-[#121512]/90 p-6 transition-colors duration-300 hover:border-[#69B342]/45"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#69B342]/30 bg-[#69B342]/10 text-[#69B342]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#69B342]">
                      {category.code}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-[#F4F7F3]">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#9D9D9D]">
                    {category.summary}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-white/[0.06] pt-4">
                    {category.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 font-mono text-[11px] text-[#D9EAD0]"
                      >
                        <span className="h-1 w-1 rounded-full bg-[#69B342]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </ViewfinderFrame>
              </motion.div>
            );
          })}
        </div>

        {/* Animated Procurement Execution Pipeline */}
        <div className="mt-14 rounded-3xl border border-white/[0.08] bg-[#121512]/80 p-6 sm:p-10">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#69B342]">
                Workflow Pengadaan &amp; Instalasi
              </span>
              <h3 className="mt-1.5 font-display text-xl font-bold text-[#F4F7F3] sm:text-2xl">
                {section?.subheading || "Terukur dari Survei hingga Serah Terima (BAST)"}
              </h3>
            </div>
            <MagneticButton
              href={section?.ctaTarget || "/#contact"}
              variant="outline"
              className="px-5 py-2.5 text-xs"
            >
              {section?.ctaLabel || "Ajukan Permintaan Penawaran"}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </MagneticButton>
          </div>

          <div className="relative grid gap-5 md:grid-cols-5">
            {/* Horizontal laser connector line on desktop */}
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 1, ease: MOTION_EASINGS.outExpo }}
              className="pointer-events-none absolute top-5 right-8 left-8 hidden h-[1px] origin-left bg-gradient-to-r from-[#69B342]/70 via-[#69B342]/40 to-[#69B342]/70 md:block"
            />

            {stages.map((stage, idx) => (
              <motion.div
                key={stage.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.09,
                  ease: MOTION_EASINGS.outExpo,
                }}
                className="relative rounded-2xl border border-white/[0.06] bg-[#090B09]/70 p-4 md:border-none md:bg-transparent md:p-0"
              >
                <div className="relative z-10 mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#69B342]/45 bg-[#090B09] font-mono text-xs font-bold text-[#69B342] shadow-[0_0_18px_rgba(105,179,66,0.2)]">
                  {stage.step}
                </div>
                <h4 className="font-display text-sm font-semibold text-[#F4F7F3]">
                  {stage.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[#9D9D9D]">
                  {stage.detail}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Service Schemes */}
          <div className="mt-8 flex flex-wrap items-center gap-2.5 border-t border-white/[0.06] pt-6">
            <span className="mr-2 font-mono text-[11px] uppercase tracking-wider text-[#9D9D9D]">
              Skema Layanan:
            </span>
            {schemes.map((scheme) => (
              <span
                key={scheme.name}
                title={scheme.detail || undefined}
                className="rounded-full border border-[#69B342]/25 bg-[#69B342]/10 px-3.5 py-1 font-mono text-[11px] text-[#D9EAD0]"
              >
                {scheme.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
