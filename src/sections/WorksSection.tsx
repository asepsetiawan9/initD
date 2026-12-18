"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import type { ProjectCategory } from "@/types";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Web Platform",
  "Mobile App",
  "Branding & 3D",
];

export function WorksSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const filtered =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section
      id="works"
      className="relative border-t border-white/[0.06] py-28 sm:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-12 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#69B342]" />
              <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#69B342]">
                03 / Selected Works
              </span>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#F4F7F3] sm:text-5xl">
              Engineered for Impact.
            </h2>
          </div>

          {/* Shared-layout animated filter pills */}
          <div className="flex flex-wrap gap-2 rounded-full border border-white/[0.08] bg-[#121512] p-1.5">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-full px-4 py-2 font-mono text-xs transition-colors cursor-pointer ${
                    isActive
                      ? "text-[#090B09] font-semibold"
                      : "text-[#9D9D9D] hover:text-[#F4F7F3]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="works-filter-pill"
                      transition={{
                        type: "spring",
                        stiffness: 350,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-full bg-[#69B342]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="grid gap-8 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.article
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="group"
              >
                <Link
                  href={`/works/${project.slug}`}
                  data-cursor="VIEW"
                  className="block overflow-hidden rounded-3xl border border-white/[0.08] bg-[#121512] transition-colors duration-300 hover:border-[#69B342]/45"
                >
                  {/* Visual Showcase Stage */}
                  <div
                    className="relative aspect-[16/10] overflow-hidden p-8"
                    style={{
                      background: `radial-gradient(circle at 80% 20%, ${project.accentColor}26, transparent 55%), linear-gradient(135deg, ${project.gradientFrom}, ${project.gradientTo})`,
                    }}
                  >
                    {/* Subtle architectural grid */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-20 transition-transform duration-700 ease-out group-hover:scale-105"
                      style={{
                        backgroundImage:
                          "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
                        backgroundSize: "36px 36px",
                      }}
                    />

                    {/* Floating geometric accent */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-10 -bottom-10 h-52 w-52 rounded-full border border-[#69B342]/30 transition-transform duration-700 ease-out group-hover:scale-125 group-hover:rotate-12"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute right-6 bottom-6 h-28 w-28 rounded-full border border-white/10 transition-transform duration-700 ease-out group-hover:-translate-x-3 group-hover:-translate-y-3"
                    />

                    <div className="relative z-10 flex h-full flex-col justify-between">
                      <div className="flex items-center justify-between">
                        <span className="rounded-full border border-white/15 bg-black/40 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#D9EAD0] backdrop-blur-md">
                          {project.index} / {project.category}
                        </span>
                        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/40 text-[#F4F7F3] transition-all duration-300 group-hover:border-[#69B342] group-hover:bg-[#69B342] group-hover:text-[#090B09]">
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>

                      <div>
                        <p className="font-mono text-xs uppercase tracking-widest text-[#9D9D9D]">
                          {project.client} — {project.year}
                        </p>
                        <h3 className="mt-2 font-display text-2xl font-bold text-[#F4F7F3] sm:text-3xl">
                          {project.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="p-6 sm:p-8">
                    <p className="text-sm leading-relaxed text-[#9D9D9D]">
                      {project.tagline}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 font-mono text-[11px] text-[#D9EAD0]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
