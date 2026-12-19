import { cacheLife, cacheTag } from "next/cache";
import type {
  ApiProjectCategory,
  ApiProjectDetail,
  ApiProjectSummary,
} from "@/types/api";
import type { ProjectCategoryOption, ProjectItem } from "@/types";
import { ApiError, fetchApi, withApiFallback } from "./client";
import {
  mapProjectCategories,
  mapProjectDetail,
  mapProjectSummary,
} from "./mappers";

async function loadProjectCategoriesCached(): Promise<ProjectCategoryOption[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("projects");

  const res = await fetchApi<ApiProjectCategory[]>(
    "/api/v1/project-categories"
  );
  return mapProjectCategories(res.data);
}

export async function getProjectCategories(): Promise<ProjectCategoryOption[]> {
  return withApiFallback(
    "/api/v1/project-categories",
    loadProjectCategoriesCached,
    []
  );
}

async function loadProjectsCached(): Promise<ProjectItem[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("projects");

  const res = await fetchApi<ApiProjectSummary[]>(
    "/api/v1/projects?per_page=50"
  );
  return (res.data ?? []).map((p, idx) => mapProjectSummary(p, idx));
}

export async function getProjects(): Promise<ProjectItem[]> {
  return withApiFallback("/api/v1/projects", loadProjectsCached, []);
}

async function loadProjectSlugsCached(): Promise<string[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("projects");

  const res = await fetchApi<Array<string | { slug: string }>>(
    "/api/v1/projects/slugs"
  );
  return (res.data ?? [])
    .map((item) => (typeof item === "string" ? item : item.slug))
    .filter(
      (slug): slug is string => typeof slug === "string" && slug.length > 0
    );
}

export async function getProjectSlugs(): Promise<string[]> {
  return withApiFallback("/api/v1/projects/slugs", loadProjectSlugsCached, []);
}

async function loadProjectBySlugCached(
  slug: string
): Promise<{ project: ProjectItem; detail: ApiProjectDetail } | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("projects", `project:${slug}`);

  try {
    const res = await fetchApi<ApiProjectDetail>(
      `/api/v1/projects/${encodeURIComponent(slug)}`
    );
    if (!res.data) return null;

    return {
      project: mapProjectDetail(res.data),
      detail: res.data,
    };
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) {
      return null;
    }
    throw err;
  }
}

export async function getProjectBySlug(
  slug: string
): Promise<{ project: ProjectItem; detail: ApiProjectDetail } | null> {
  return withApiFallback(
    `/api/v1/projects/${slug}`,
    () => loadProjectBySlugCached(slug),
    null
  );
}
