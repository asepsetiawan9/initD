"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { MOTION_EASINGS, VIEWPORT_ONCE } from "@/lib/motion";

export function ProjectArchitectureDiagram({
  nodes,
}: {
  nodes: string[];
}) {
  if (nodes.length === 0) return null;

  return (
    <div className="mt-10 rounded-2xl border border-[#69B342]/30 bg-[#121512]/90 p-6 sm:p-8">
      <div className="mb-6 flex items-center justify-between gap-4">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#69B342]">
          System Architecture &amp; Data Flow
        </span>
        <span className="font-mono text-[11px] text-[#9D9D9D]">
          End-to-End Integration
        </span>
      </div>

      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        {nodes.map((node, idx) => (
          <div
            key={node}
            className="flex flex-col items-stretch gap-3 md:flex-1 md:flex-row md:items-center"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{
                duration: 0.45,
                delay: idx * 0.1,
                ease: MOTION_EASINGS.outExpo,
              }}
              className="flex-1 rounded-xl border border-white/[0.1] bg-[#090B09] px-4 py-3.5"
            >
              <span className="block font-mono text-[10px] uppercase tracking-widest text-[#69B342]">
                Node 0{idx + 1}
              </span>
              <span className="mt-1 block font-display text-sm font-semibold text-[#F4F7F3]">
                {node}
              </span>
            </motion.div>

            {idx < nodes.length - 1 && (
              <div className="flex items-center justify-center text-[#69B342]">
                <ArrowRight className="h-4 w-4 rotate-90 md:rotate-0" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
