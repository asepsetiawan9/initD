"use client";

import { useState, type MouseEvent } from "react";
import { motion } from "framer-motion";
import { Plus, Minus, CheckCircle2, Code2, Boxes } from "lucide-react";
import { DecodeText } from "@/components/atoms/DecodeText";
import { ScanReveal } from "@/components/atoms/ScanReveal";
import type {
  PageSectionView,
  ServiceItem,
  ServiceTrack,
  ServiceTrackOption,
} from "@/types";

function ServiceCard({
  service,
  isOpen,
  onToggle,
}: {
  service: ServiceItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const isSupply = service.track === "supply";

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121512]/80 transition-colors duration-300 hover:border-[#69B342]/45"
    >
      {/* Cursor-tracking green radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(420px circle at ${coords.x}px ${coords.y}px, rgba(105, 179, 66, 0.14), transparent 65%)`,
        }}
      />

      <button
        type="button"
        onClick={onToggle}
        className="relative z-10 flex w-full cursor-pointer items-center justify-between gap-6 p-6 text-left sm:p-8"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-7">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs tracking-[0.2em] text-[#69B342]">
              {service.index}
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                isSupply
                  ? "border-[#7CBA5B]/40 bg-[#7CBA5B]/10 text-[#D9EAD0]"
                  : "border-white/15 bg-white/[0.04] text-[#9D9D9D]"
              }`}
            >
              {isSupply ? (
                <Boxes className="h-3 w-3 text-[#69B342]" />
              ) : (
                <Code2 className="h-3 w-3 text-[#69B342]" />
              )}
              {service.track.toUpperCase()}
            </span>
          </div>

          <div>
            <h3 className="font-display text-xl font-semibold text-[#F4F7F3] sm:text-2xl">
              {service.title}
            </h3>
            <p className="mt-1 font-mono text-xs text-[#9D9D9D]">
              {service.subtitle}
            </p>
          </div>
        </div>

        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-[#F4F7F3] transition-colors group-hover:border-[#69B342]">
          {isOpen ? (
            <Minus className="h-4 w-4 text-[#69B342]" />
          ) : (
            <Plus className="h-4 w-4" />
          )}
        </span>
      </button>

      {/* Smooth CSS grid-template-rows expand */}
      <div
        className={`relative z-10 grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
          isOpen
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="border-t border-white/[0.06] px-6 pt-6 pb-8 sm:px-8">
            <div className="grid gap-6 md:grid-cols-12">
              <p className="text-sm leading-relaxed text-[#9D9D9D] sm:text-base md:col-span-7">
                {service.description}
              </p>
              <ul className="grid gap-2.5 sm:grid-cols-2 md:col-span-5">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-xs font-medium text-[#D9EAD0]"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#69B342]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ServicesSection({
  tracks,
  services,
  section,
  orderLabel = "02",
}: {
  tracks: ServiceTrackOption[];
  services: ServiceItem[];
  section?: PageSectionView;
  orderLabel?: string;
}) {
  const [openId, setOpenId] = useState<string>(services[0]?.id ?? "");
  const [track, setTrack] = useState<"all" | ServiceTrack>("all");

  const trackTabs: Array<{ id: string; label: string }> = [
    {
      id: "all",
      label: `Semua Pilar (${String(services.length).padStart(2, "0")})`,
    },
    ...tracks.map((t) => ({
      id: t.code,
      label: t.name,
    })),
  ];

  const visibleServices =
    track === "all" ? services : services.filter((s) => s.track === track);

  return (
    <section
      id="services"
      className="relative border-t border-white/[0.06] py-28 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-12 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <ScanReveal>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#69B342]" />
              <DecodeText
                text={`${orderLabel} / ${section?.eyebrow || "Dual-Core Capabilities"}`}
                className="font-mono text-xs uppercase tracking-[0.24em] text-[#69B342]"
              />
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#F4F7F3] sm:text-5xl">
              {section?.heading || "Dual-Core Capabilities"}
            </h2>
          </ScanReveal>

          {/* Track Switcher */}
          <div className="flex flex-wrap gap-2 rounded-2xl border border-white/[0.08] bg-[#121512] p-1.5 sm:rounded-full">
            {trackTabs.map((tab) => {
              const isActive = track === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setTrack(tab.id)}
                  className={`relative cursor-pointer rounded-full px-4 py-2 font-mono text-xs transition-colors ${
                    isActive
                      ? "font-semibold text-[#090B09]"
                      : "text-[#9D9D9D] hover:text-[#F4F7F3]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="services-track-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#69B342]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {visibleServices.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              isOpen={openId === service.id}
              onToggle={() =>
                setOpenId((prev) => (prev === service.id ? "" : service.id))
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
