import { cacheLife, cacheTag } from "next/cache";
import type { ApiProcurementPayload } from "@/types/api";
import type { ProcurementCategoryItem, ProcurementStageItem } from "@/types";
import { fetchApi, withApiFallback } from "./client";
import { mapProcurement } from "./mappers";

async function loadProcurementDataCached(): Promise<{
  categories: ProcurementCategoryItem[];
  stages: ProcurementStageItem[];
  schemes: Array<{ name: string; detail: string }>;
}> {
  "use cache";
  cacheLife("hours");
  cacheTag("procurement");

  const res = await fetchApi<ApiProcurementPayload>("/api/v1/procurement");
  return mapProcurement(res.data);
}

export async function getProcurementData(): Promise<{
  categories: ProcurementCategoryItem[];
  stages: ProcurementStageItem[];
  schemes: Array<{ name: string; detail: string }>;
}> {
  return withApiFallback("/api/v1/procurement", loadProcurementDataCached, {
    categories: [],
    stages: [],
    schemes: [],
  });
}
