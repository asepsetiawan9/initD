"use client";

import { useState } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import { ViewfinderFrame } from "@/components/atoms/ViewfinderFrame";
import { ScanReveal } from "@/components/atoms/ScanReveal";
import { ProjectLightbox } from "@/components/organisms/ProjectLightbox";
import type { ProjectItem } from "@/types";

export function ProjectDetailGallery({ project }: { project: ProjectItem }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  if (project.gallery.length === 0) return null;

  return (
    <section className="mt-12">
      <div className="mb-5 flex items-center justify-between gap-4">
        <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#69B342]">
          Dokumentasi &amp; Galeri Visual ({project.gallery.length})
        </h2>
        <span className="font-mono text-[11px] text-[#9D9D9D]">
          Klik visual untuk memperbesar
        </span>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {project.gallery.map((media, idx) => (
          <button
            key={`${media.src}-${idx}`}
            type="button"
            onClick={() => setOpenIndex(idx)}
            className="cursor-pointer text-left"
          >
            <ViewfinderFrame
              codeLabel={media.label ?? media.kind}
              className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121512] transition-colors hover:border-[#69B342]/45"
            >
              <ScanReveal>
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#090B09]">
                  <Image
                    src={media.src}
                    alt={media.alt}
                    width={media.width}
                    height={media.height}
                    unoptimized={media.src.endsWith(".svg")}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.03] ${
                      media.kind === "mobile"
                        ? "object-contain p-4"
                        : "object-cover"
                    }`}
                  />
                  <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/65 text-[#D9EAD0] backdrop-blur-md">
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                </div>
              </ScanReveal>
              <div className="flex items-center justify-between gap-4 px-5 py-3.5">
                <span className="text-xs text-[#D9EAD0]">{media.alt}</span>
                <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-[#69B342]">
                  {media.kind}
                </span>
              </div>
            </ViewfinderFrame>
          </button>
        ))}
      </div>

      <ProjectLightbox
        key={openIndex ?? -1}
        project={openIndex !== null ? project : null}
        initialIndex={openIndex ?? 0}
        onClose={() => setOpenIndex(null)}
      />
    </section>
  );
}
