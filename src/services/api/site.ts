import { cacheLife, cacheTag } from "next/cache";
import type { ApiSitePayload, ApiTechItem } from "@/types/api";
import { fetchApi, withApiFallback } from "./client";
import { mapSitePayload, type CompanySiteView } from "./mappers";

async function loadSiteDataCached(): Promise<{
  site: CompanySiteView;
  raw: ApiSitePayload | null;
}> {
  "use cache";
  cacheLife("hours");
  cacheTag("site", "settings");

  const res = await fetchApi<ApiSitePayload>("/api/v1/site");
  const raw = res.data;
  const generatedAt =
    typeof res.meta?.generated_at === "string"
      ? res.meta.generated_at
      : undefined;

  return {
    site: mapSitePayload(raw, generatedAt),
    raw,
  };
}

export async function getSiteData(): Promise<{
  site: CompanySiteView;
  raw: ApiSitePayload | null;
}> {
  return withApiFallback("/api/v1/site", loadSiteDataCached, {
    site: mapSitePayload(null),
    raw: null,
  });
}

async function loadTechEcosystemCached(): Promise<{
  row1: string[];
  row2: string[];
}> {
  "use cache";
  cacheLife("hours");
  cacheTag("site");

  const res = await fetchApi<ApiTechItem[]>("/api/v1/tech-items");
  const list = res.data ?? [];
  return {
    row1: list.filter((item) => item.marquee_row === 1).map((item) => item.name),
    row2: list.filter((item) => item.marquee_row === 2).map((item) => item.name),
  };
}

export async function getTechEcosystem(): Promise<{
  row1: string[];
  row2: string[];
}> {
  return withApiFallback("/api/v1/tech-items", loadTechEcosystemCached, {
    row1: [],
    row2: [],
  });
}
