"use client";

import { useState, type MouseEvent } from "react";
import { Plus, Minus, CheckCircle2 } from "lucide-react";
import { SERVICES } from "@/data/services";
import type { ServiceItem } from "@/types";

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

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121512]/80 transition-colors duration-300 hover:border-[#69B342]/45"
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
        className="relative z-10 flex w-full items-center justify-between gap-6 p-6 text-left sm:p-8 cursor-pointer"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-8">
          <span className="font-mono text-xs tracking-[0.2em] text-[#69B342]">
            {service.index}
          </span>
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
          <div className="border-t border-white/[0.06] px-6 pb-8 pt-6 sm:px-8">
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

export function ServicesSection() {
  const [openId, setOpenId] = useState<string>(SERVICES[0].id);

  return (
    <section
      id="services"
      className="relative border-t border-white/[0.06] py-28 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#69B342]" />
              <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#69B342]">
                02 / Capabilities
              </span>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#F4F7F3] sm:text-5xl">
              Crafting Systems That Move.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#9D9D9D]">
            Dari ide awal hingga arsitektur produksi berskala besar, tim kami
            menggabungkan keahlian desain, motion, dan rekayasa perangkat lunak.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {SERVICES.map((service) => (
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
