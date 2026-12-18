import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ArrowRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { MagneticButton } from "@/components/atoms/MagneticButton";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

async function ProjectDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const currentIndex = PROJECTS.findIndex((p) => p.slug === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const project = PROJECTS[currentIndex];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <div className="mx-auto max-w-5xl px-6 lg:px-10">
      <Link
        href="/#works"
        className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#9D9D9D] transition-colors hover:text-[#69B342]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Selected Works
      </Link>

      <div className="mt-8">
        <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#69B342]">
          {project.index} / {project.category} — {project.year}
        </span>
        <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-[#F4F7F3] sm:text-6xl">
          {project.title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#9D9D9D] sm:text-lg">
          {project.summary}
        </p>
      </div>

      {/* Hero Visual Banner */}
      <div
        className="relative mt-12 aspect-[16/9] overflow-hidden rounded-3xl border border-white/[0.08] p-8 sm:p-12"
        style={{
          background: `radial-gradient(circle at 80% 20%, ${project.accentColor}30, transparent 55%), linear-gradient(135deg, ${project.gradientFrom}, ${project.gradientTo})`,
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="relative z-10 flex h-full flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-widest text-[#D9EAD0]">
              Client: {project.client}
            </span>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/40 px-4 py-1.5 font-mono text-xs text-[#F4F7F3] backdrop-blur-md transition-colors hover:border-[#69B342] hover:text-[#69B342]"
              >
                Visit Live
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl border border-white/10 bg-black/45 p-5 backdrop-blur-md"
              >
                <div className="font-display text-2xl font-bold text-[#69B342] sm:text-3xl">
                  {metric.value}
                </div>
                <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-[#9D9D9D]">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Challenge & Solution */}
      <div className="mt-14 grid gap-8 md:grid-cols-2">
        <div className="rounded-2xl border border-white/[0.08] bg-[#121512] p-8">
          <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#69B342]">
            The Challenge
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#9D9D9D] sm:text-base">
            {project.challenge}
          </p>
        </div>
        <div className="rounded-2xl border border-white/[0.08] bg-[#121512] p-8">
          <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#69B342]">
            The Solution
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#9D9D9D] sm:text-base">
            {project.solution}
          </p>
        </div>
      </div>

      {/* Tech Stack */}
      <div className="mt-10 rounded-2xl border border-white/[0.08] bg-[#121512] p-8">
        <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[#9D9D9D]">
          Architecture & Stack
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
      <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-white/[0.08] pt-10 sm:flex-row sm:items-center">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-[#9D9D9D]">
            Next Case Study
          </span>
          <h3 className="mt-1 font-display text-2xl font-bold text-[#F4F7F3]">
            {nextProject.title}
          </h3>
        </div>
        <MagneticButton href={`/works/${nextProject.slug}`} variant="primary">
          View Next Project
          <ArrowRight className="h-4 w-4" />
        </MagneticButton>
      </div>
    </div>
  );
}

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <main className="min-h-screen pt-32 pb-24">
      <Suspense fallback={<div className="min-h-screen bg-[#090B09]" />}>
        <ProjectDetailContent params={params} />
      </Suspense>
    </main>
  );
}
