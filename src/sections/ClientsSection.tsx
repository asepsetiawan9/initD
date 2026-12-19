"use client";

import { motion } from "framer-motion";
import { Building2, GraduationCap, Landmark, MapPin } from "lucide-react";
import type { ClientItem, PageSectionView } from "@/types";

const SECTOR_ICON: Record<string, typeof Landmark> = {
  education: GraduationCap,
  enterprise: Building2,
  govtech: Landmark,
};

export function ClientsSection({
  clients,
  section,
  orderLabel = "05",
}: {
  clients: ClientItem[];
  section?: PageSectionView;
  orderLabel?: string;
}) {
  return (
    <section
      id="clients"
      className="relative border-t border-white/[0.06] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#69B342]" />
              <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#69B342]">
                {orderLabel} / {section?.eyebrow || "Trusted By"}
              </span>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#F4F7F3] sm:text-5xl">
              {section?.heading || "Klien & Instansi Mitra"}
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#9D9D9D] sm:text-base">
            {section?.body ||
              "Dipercaya oleh instansi pemerintahan desa/kecamatan, institusi pendidikan, dan sektor korporasi."}
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {clients.map((client, idx) => {
            const Icon =
              SECTOR_ICON[client.sectorSlug || client.sector.toLowerCase()] ??
              Building2;
            return (
              <motion.div
                key={client.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/[0.08] bg-[#121512]/90 p-7 transition-colors duration-300 hover:border-[#69B342]/45"
              >
                <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#69B342]/[0.06] blur-2xl transition-opacity duration-300 group-hover:opacity-100 opacity-0" />

                <div>
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#69B342]/25 bg-[#69B342]/10 text-[#69B342]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#9D9D9D]">
                      {client.sector}
                    </span>
                  </div>

                  <div className="mb-2 flex items-baseline gap-2.5">
                    <span className="font-mono text-xs text-[#69B342]">
                      {client.index}
                    </span>
                    <h3 className="font-display text-xl font-bold tracking-tight text-[#F4F7F3] transition-colors group-hover:text-[#D9EAD0]">
                      {client.name}
                    </h3>
                  </div>

                  <p className="text-sm leading-relaxed text-[#9D9D9D]">
                    {client.scope}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-2 border-t border-white/[0.06] pt-4 font-mono text-xs text-[#9D9D9D]">
                  <MapPin className="h-3.5 w-3.5 text-[#69B342]" />
                  <span>{client.location}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
