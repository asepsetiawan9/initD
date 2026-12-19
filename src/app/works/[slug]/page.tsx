import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  ArrowRight,
  Lock,
  Radio,
  Smartphone,
} from "lucide-react";
import { getProjectBySlug, getProjectSlugs } from "@/services/api/projects";
import { MagneticButton } from "@/components/atoms/MagneticButton";
import { ViewfinderFrame } from "@/components/atoms/ViewfinderFrame";
import { ScanReveal } from "@/components/atoms/ScanReveal";
import { ProjectArchitectureDiagram } from "@/components/organisms/ProjectArchitectureDiagram";
import { ProjectDetailGallery } from "@/components/organisms/ProjectDetailGallery";

export const ensureStatic = "navigation";

export async function generateStaticParams() {
  const slugs = await getProjectSlugs();
  if (slugs.length === 0) {
    return [{ slug: "__fallback" }];
  }
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const result = await getProjectBySlug(slug);
  if (!result) {
    return { title: "Project Not Found" };
  }

  return {
    title: result.detail.seo.title,
    description: result.detail.seo.description,
    robots: result.detail.seo.noindex ? { index: false, follow: false } : undefined,
    openGraph: result.detail.seo.og_image
      ? { images: [{ url: result.detail.seo.og_image }] }
      : undefined,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const result = await getProjectBySlug(slug);

  if (!result) {
    notFound();
  }

  const { project, detail } = result;
  const nextProject = detail.next_project;
  const isPublic = project.visibility === "public" && Boolean(project.liveUrl);

  return (
    <main className="min-h-screen pt-32 pb-24">
      <div className="mx-auto max-w-5xl px-6 lg:px-10">
      <Link
        href="/#works"
        className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#9D9D9D] transition-colors hover:text-[#69B342]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Kembali ke Portfolio
      </Link>

      <div className="mt-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#69B342]">
            {project.index} / {project.category} — {project.year}
          </span>

          {isPublic ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#69B342]/45 bg-[#69B342]/10 px-3 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#69B342]">
              ● LIVE WEBSITE
            </span>
          ) : project.delivery !== "software" ||
            project.categorySlug === "procurement-infra" ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#69B342]/40 bg-[#69B342]/10 px-3 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#D9EAD0]">
              <Radio className="h-3 w-3 text-[#69B342]" />
              FIELD DEPLOYMENT
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#9D9D9D]">
              <Lock className="h-3 w-3 text-[#69B342]" />
              INTERNAL DEPLOYMENT
            </span>
          )}

          {project.isMockupPreview && (
            <span className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#9D9D9D]">
              Ilustrasi Visual Mockup
            </span>
          )}
        </div>

        <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-[#F4F7F3] sm:text-6xl">
          {project.title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#9D9D9D] sm:text-lg">
          {project.summary}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {project.platforms.map((platform) => (
            <span
              key={platform}
              className="rounded-full border border-[#69B342]/30 bg-[#69B342]/10 px-3.5 py-1 font-mono text-xs text-[#D9EAD0]"
            >
              {platform}
            </span>
          ))}
          {isPublic && project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#69B342] px-4 py-1.5 font-mono text-xs font-semibold text-[#090B09] transition-colors hover:bg-[#7CBA5B]"
            >
              Kunjungi Situs
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
          {project.playStoreUrl && (
            <a
              href={project.playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 font-mono text-xs text-[#F4F7F3] transition-colors hover:border-[#69B342]"
            >
              <Smartphone className="h-3.5 w-3.5 text-[#69B342]" />
              Aplikasi Android
            </a>
          )}
        </div>
      </div>

      {/* Hero Visual Banner with real Cover Visual */}
      <ViewfinderFrame
        codeLabel={project.cover.label ?? project.index}
        active
        className="mt-10 overflow-hidden rounded-3xl border border-white/[0.1] bg-[#121512]"
      >
        <ScanReveal>
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#090B09]">
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              width={project.cover.width}
              height={project.cover.height}
              unoptimized={project.cover.src.endsWith(".svg")}
              preload
              sizes="(max-width: 1024px) 100vw, 960px"
              className="h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090B09] via-transparent to-[#090B09]/40"
            />
            <div className="pointer-events-none absolute top-5 left-5 right-5 flex items-center justify-between">
              <span className="rounded-full border border-white/15 bg-black/65 px-3.5 py-1 font-mono text-[11px] uppercase tracking-widest text-[#D9EAD0] backdrop-blur-md">
                Client: {project.client}
              </span>
            </div>
          </div>
        </ScanReveal>

        <div className="grid gap-4 border-t border-white/[0.08] bg-[#0B0E0B] p-5 sm:grid-cols-3 sm:p-7">
          {(project.procurementScope ?? project.metrics).map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-white/[0.08] bg-[#121512] p-4 sm:p-5"
            >
              <div className="font-display text-xl font-bold text-[#69B342] sm:text-2xl">
                {metric.value}
              </div>
              <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-[#9D9D9D]">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </ViewfinderFrame>

      {/* Optional Multi-Platform System Flow */}
      {project.architectureFlow && (
        <ProjectArchitectureDiagram nodes={project.architectureFlow} />
      )}

      {/* Visual Gallery + Lightbox */}
      <ProjectDetailGallery project={project} />

      {/* Challenge & Solution */}
      <div className="mt-14 grid gap-8 md:grid-cols-2">
        <div className="rounded-2xl border border-white/[0.08] bg-[#121512] p-8">
          <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#69B342]">
            Kebutuhan &amp; Tantangan
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#9D9D9D] sm:text-base">
            {project.challenge}
          </p>
        </div>
        <div className="rounded-2xl border border-white/[0.08] bg-[#121512] p-8">
          <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#69B342]">
            Solusi &amp; Implementasi
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#9D9D9D] sm:text-base">
            {project.solution}
          </p>
        </div>
      </div>

      {/* Tech & Hardware Stack */}
      <div className="mt-10 rounded-2xl border border-white/[0.08] bg-[#121512] p-8">
        <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#9D9D9D]">
          Architecture, Perangkat &amp; Stack
        </h2>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-[#69B342]/30 bg-[#69B342]/10 px-4 py-1.5 font-mono text-xs text-[#D9EAD0]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Next Project */}
      {nextProject && (
        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-white/[0.08] pt-10 sm:flex-row sm:items-center">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#9D9D9D]">
              Dossier Berikutnya
            </span>
            <h3 className="mt-1 font-display text-2xl font-bold text-[#F4F7F3]">
              {nextProject.title}
            </h3>
          </div>
          <MagneticButton href={`/works/${nextProject.slug}`} variant="primary">
            Lihat Proyek Berikutnya
            <ArrowRight className="h-4 w-4" />
          </MagneticButton>
        </div>
      )}
      </div>
    </main>
  );
}
