import { cacheLife, cacheTag } from "next/cache";
import type { ApiLeadType } from "@/types/api";
import { fetchApi, withApiFallback } from "./client";

async function loadLeadTypesCached(): Promise<ApiLeadType[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("lead_types");

  const res = await fetchApi<ApiLeadType[]>("/api/v1/lead-types");
  return res.data ?? [];
}

export async function getLeadTypes(): Promise<ApiLeadType[]> {
  return withApiFallback("/api/v1/lead-types", loadLeadTypesCached, []);
}
