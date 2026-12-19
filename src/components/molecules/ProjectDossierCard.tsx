"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Lock,
  Radio,
  Images,
  ExternalLink,
  Smartphone,
  Globe,
  Camera,
} from "lucide-react";
import { ViewfinderFrame } from "@/components/atoms/ViewfinderFrame";
import { ScanReveal } from "@/components/atoms/ScanReveal";
import { MOTION_DURATIONS, MOTION_EASINGS } from "@/lib/motion";
import type { ProjectItem } from "@/types";

const PLATFORM_ICON: Record<string, typeof Globe> = {
  web: Globe,
  android: Smartphone,
  cctv: Camera,
};

interface ProjectDossierCardProps {
  project: ProjectItem;
  onOpenGallery: (project: ProjectItem) => void;
}

export function ProjectDossierCard({
  project,
  onOpenGallery,
}: ProjectDossierCardProps) {
  const mobileMedia = project.gallery.find((item) => item.kind === "mobile");
  const isHybridMobile =
    (project.platformSlugs.includes("android") ||
      project.platforms.includes("Android")) &&
    Boolean(mobileMedia);
  const isCctv =
    project.delivery !== "software" ||
    project.categorySlug === "procurement-infra";
  const isPublic = project.visibility === "public" && Boolean(project.liveUrl);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{
        duration: MOTION_DURATIONS.base,
        ease: MOTION_EASINGS.outExpo,
      }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-[#121512] transition-colors duration-300 hover:border-[#69B342]/45"
    >
      {/* Visual Stage */}
      <Link
        href={`/works/${project.slug}`}
        data-cursor="VIEW"
        className="relative block"
      >
        <ViewfinderFrame
          codeLabel={project.cover.label ?? project.index}
          className="relative aspect-[16/10] overflow-hidden bg-[#090B09]"
        >
          <ScanReveal className="h-full w-full">
            <div
              className="relative h-full w-full"
              style={{
                background: `radial-gradient(circle at 80% 20%, ${project.accentColor}22, transparent 58%), linear-gradient(135deg, ${project.gradientFrom}, ${project.gradientTo})`,
              }}
            >
              <Image
                src={project.cover.src}
                alt={project.cover.alt}
                width={project.cover.width}
                height={project.cover.height}
                unoptimized={project.cover.src.endsWith(".svg")}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />

              {/* Dark gradient scrim for crisp HUD legibility */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090B09]/95 via-[#090B09]/25 to-[#090B09]/65"
              />

              {/* CCTV Command Center Scanline Overlay */}
              {isCctv && (
                <div
                  aria-hidden="true"
                  className="animate-scan-sweep pointer-events-none absolute right-0 left-0 h-10 bg-gradient-to-b from-transparent via-[#69B342]/18 to-transparent"
                />
              )}
            </div>
          </ScanReveal>

          {/* Device Constellation: Floating Android preview on hybrid Web+Mobile projects */}
          {isHybridMobile && mobileMedia && (
            <div className="pointer-events-none absolute right-5 bottom-4 z-20 hidden w-[23%] min-w-[92px] max-w-[122px] overflow-hidden rounded-2xl border border-[#69B342]/50 bg-[#090B09] p-1 shadow-[0_14px_32px_rgba(0,0,0,0.65)] transition-transform duration-500 ease-out group-hover:-translate-y-2 sm:block">
              <div className="overflow-hidden rounded-xl">
                <Image
                  src={mobileMedia.src}
                  alt={mobileMedia.alt}
                  width={mobileMedia.width}
                  height={mobileMedia.height}
                  unoptimized={mobileMedia.src.endsWith(".svg")}
                  className="aspect-[9/16] h-auto w-full object-cover"
                />
              </div>
              <div className="mt-1 flex items-center justify-center gap-1 font-mono text-[9px] uppercase tracking-wider text-[#69B342]">
                <Smartphone className="h-2.5 w-2.5" />
                <span>Android</span>
              </div>
            </div>
          )}

          {/* Top Telemetry Strip */}
          <div className="pointer-events-none absolute inset-x-4 top-4 z-20 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-white/15 bg-black/65 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#D9EAD0] backdrop-blur-md">
                {project.index} / {project.category}
              </span>

              {isPublic ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#69B342]/50 bg-[#090B09]/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#69B342] backdrop-blur-md">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#69B342] opacity-80" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#69B342]" />
                  </span>
                  LIVE
                </span>
              ) : isCctv ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#69B342]/45 bg-black/75 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#D9EAD0] backdrop-blur-md">
                  <Radio className="h-3 w-3 text-[#69B342]" />
                  FIELD DEPLOYMENT
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/75 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#9D9D9D] backdrop-blur-md">
                  <Lock className="h-3 w-3 text-[#69B342]" />
                  INTERNAL
                </span>
              )}
            </div>

            {project.isMockupPreview && (
              <span className="rounded-md border border-white/10 bg-black/65 px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest text-[#9D9D9D] backdrop-blur-md">
                Visual Mockup
              </span>
            )}
          </div>

          {/* Bottom Title Overlay */}
          <div className="pointer-events-none absolute inset-x-5 bottom-4 z-20 pr-24">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#D9EAD0]/80">
              {project.client} — {project.year}
            </p>
            <h3 className="mt-1 font-display text-xl font-bold text-[#F4F7F3] sm:text-2xl">
              {project.title}
            </h3>
          </div>
        </ViewfinderFrame>
      </Link>

      {/* Card Body & Actions */}
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <p className="text-sm leading-relaxed text-[#9D9D9D]">
            {project.tagline}
          </p>

          {/* Platforms + Metrics Mini Row */}
          <div className="mt-4 flex flex-wrap gap-2">
            {project.platforms.map((platform, idx) => {
              const slug =
                project.platformSlugs[idx] ?? platform.toLowerCase();
              const Icon = PLATFORM_ICON[slug];
              return (
                <span
                  key={platform}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#69B342]/30 bg-[#69B342]/10 px-2.5 py-1 font-mono text-[11px] text-[#D9EAD0]"
                >
                  {Icon && <Icon className="h-3 w-3 text-[#69B342]" />}
                  {platform}
                </span>
              );
            })}
            {project.techStack.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 font-mono text-[11px] text-[#9D9D9D]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenGallery(project)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-3.5 py-1.5 font-mono text-xs text-[#D9EAD0] transition-colors hover:border-[#69B342] hover:text-[#69B342]"
            >
              <Images className="h-3.5 w-3.5" />
              Galeri ({project.gallery.length})
            </button>

            {isPublic && project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#69B342]/45 bg-[#69B342]/15 px-3.5 py-1.5 font-mono text-xs text-[#D9EAD0] transition-colors hover:bg-[#69B342] hover:text-[#090B09]"
              >
                Kunjungi Situs
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>

          <Link
            href={`/works/${project.slug}`}
            className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-[#69B342] transition-colors hover:text-[#D9EAD0]"
          >
            Dossier
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
