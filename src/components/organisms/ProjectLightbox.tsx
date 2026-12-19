"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Lock, X } from "lucide-react";
import type { ProjectItem } from "@/types";

interface ProjectLightboxProps {
  project: ProjectItem | null;
  initialIndex?: number;
  onClose: () => void;
}

export function ProjectLightbox({
  project,
  initialIndex = 0,
  onClose,
}: ProjectLightboxProps) {
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const slides = project ? project.gallery : [];
  const total = slides.length;
  const safeIndex = total > 0 ? Math.min(activeIndex, total - 1) : 0;
  const current = slides[safeIndex];

  useEffect(() => {
    if (!project) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && total > 1) {
        setActiveIndex((prev) => (prev + 1) % total);
      }
      if (e.key === "ArrowLeft" && total > 1) {
        setActiveIndex((prev) => (prev - 1 + total) % total);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [project, total, onClose]);

  return (
    <AnimatePresence>
      {project && current && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Galeri ${project.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/90 p-4 backdrop-blur-lg sm:p-8"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-[#69B342]/35 bg-[#090B09] shadow-2xl"
          >
            {/* Header Bar */}
            <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-5 py-4 sm:px-7">
              <div>
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#69B342]">
                  <span>{project.index}</span>
                  <span>/</span>
                  <span>{current.label ?? current.kind}</span>
                  {project.visibility === "internal" && (
                    <span className="inline-flex items-center gap-1 rounded bg-white/[0.06] px-2 py-0.5 text-[10px] text-[#9D9D9D]">
                      <Lock className="h-2.5 w-2.5 text-[#69B342]" />
                      INTERNAL
                    </span>
                  )}
                </div>
                <h3 className="mt-0.5 font-display text-base font-bold text-[#F4F7F3] sm:text-lg">
                  {project.title} — {project.client}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup galeri"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#F4F7F3] transition-colors hover:border-[#69B342] hover:text-[#69B342]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Active Image Canvas */}
            <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-[#060806] p-4 sm:p-8">
              <Image
                src={current.src}
                alt={current.alt}
                width={current.width}
                height={current.height}
                unoptimized={current.src.endsWith(".svg")}
                className="max-h-[60vh] w-auto rounded-2xl border border-white/[0.08] object-contain"
              />

              {total > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) => (prev - 1 + total) % total)
                    }
                    aria-label="Gambar sebelumnya"
                    className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/75 text-[#F4F7F3] backdrop-blur-md transition-colors hover:border-[#69B342] hover:text-[#69B342] sm:left-6"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex((prev) => (prev + 1) % total)}
                    aria-label="Gambar berikutnya"
                    className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/75 text-[#F4F7F3] backdrop-blur-md transition-colors hover:border-[#69B342] hover:text-[#69B342] sm:right-6"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Footer Caption & Thumbnails */}
            <div className="flex flex-col justify-between gap-4 border-t border-white/[0.08] px-5 py-4 sm:flex-row sm:items-center sm:px-7">
              <p className="text-xs text-[#9D9D9D]">{current.alt}</p>

              {total > 1 && (
                <div className="flex items-center gap-2 overflow-x-auto">
                  {slides.map((slide, idx) => (
                    <button
                      key={`${slide.src}-${idx}`}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`cursor-pointer rounded-lg border px-3 py-1.5 font-mono text-[11px] transition-colors ${
                        idx === safeIndex
                          ? "border-[#69B342] bg-[#69B342]/20 text-[#D9EAD0]"
                          : "border-white/10 bg-white/[0.02] text-[#9D9D9D] hover:text-[#F4F7F3]"
                      }`}
                    >
                      {String(idx + 1).padStart(2, "0")} {slide.kind.toUpperCase()}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
