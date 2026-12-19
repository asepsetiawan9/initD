"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { DecodeText } from "@/components/atoms/DecodeText";
import { ScanReveal } from "@/components/atoms/ScanReveal";
import { ProjectDossierCard } from "@/components/molecules/ProjectDossierCard";
import { ProjectLightbox } from "@/components/organisms/ProjectLightbox";
import type {
  PageSectionView,
  ProjectCategoryOption,
  ProjectItem,
} from "@/types";

export function WorksSection({
  projects,
  categories,
  section,
  orderLabel = "04",
}: {
  projects: ProjectItem[];
  categories: ProjectCategoryOption[];
  section?: PageSectionView;
  orderLabel?: string;
}) {
  const [activeCategorySlug, setActiveCategorySlug] = useState<string>("all");
  const [lightboxProject, setLightboxProject] = useState<ProjectItem | null>(
    null
  );

  const derivedCategories: ProjectCategoryOption[] =
    categories.length > 0
      ? categories
      : Array.from(
          new Map(
            projects
              .filter((p) => p.categorySlug)
              .map((p) => [p.categorySlug, { slug: p.categorySlug, name: p.category }])
          ).values()
        );

  const filterOptions: ProjectCategoryOption[] = [
    { slug: "all", name: "Semua" },
    ...derivedCategories,
  ];

  const filtered =
    activeCategorySlug === "all"
      ? projects
      : projects.filter((p) => p.categorySlug === activeCategorySlug);

  return (
    <section
      id="works"
      className="relative border-t border-white/[0.06] py-28 sm:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-12 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <ScanReveal>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#69B342]" />
              <DecodeText
                text={`${orderLabel} / ${section?.eyebrow || "Selected Dossiers"}`}
                className="font-mono text-xs uppercase tracking-[0.24em] text-[#69B342]"
              />
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#F4F7F3] sm:text-5xl">
              {section?.heading || "Portofolio Implementasi"}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#9D9D9D]">
              {section?.body ||
                "Rekam jejak pengembangan sistem dan pengadaan infrastruktur bersama instansi pemerintahan, sekolah, dan perusahaan."}
            </p>
          </ScanReveal>

          {/* Shared-layout animated filter pills */}
          <div className="flex flex-wrap gap-1.5 rounded-2xl border border-white/[0.08] bg-[#121512] p-1.5 sm:rounded-full">
            {filterOptions.map((option) => {
              const isActive = activeCategorySlug === option.slug;
              return (
                <button
                  key={option.slug}
                  type="button"
                  onClick={() => setActiveCategorySlug(option.slug)}
                  className={`relative cursor-pointer rounded-full px-4 py-2 font-mono text-xs transition-colors ${
                    isActive
                      ? "font-semibold text-[#090B09]"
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
                  <span className="relative z-10">{option.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="grid gap-8 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <ProjectDossierCard
                key={project.slug}
                project={project}
                onOpenGallery={setLightboxProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectLightbox
        key={lightboxProject?.slug ?? "closed"}
        project={lightboxProject}
        onClose={() => setLightboxProject(null)}
      />
    </section>
  );
}
