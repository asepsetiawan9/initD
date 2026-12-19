import { cacheLife, cacheTag } from "next/cache";
import type { ApiServiceCatalog } from "@/types/api";
import type { ServiceItem, ServiceTrackOption } from "@/types";
import { fetchApi, withApiFallback } from "./client";
import { mapServiceCatalog } from "./mappers";

async function loadServicesCatalogCached(): Promise<{
  tracks: ServiceTrackOption[];
  services: ServiceItem[];
}> {
  "use cache";
  cacheLife("hours");
  cacheTag("services");

  const res = await fetchApi<ApiServiceCatalog>("/api/v1/services");
  return mapServiceCatalog(res.data);
}

export async function getServicesCatalog(): Promise<{
  tracks: ServiceTrackOption[];
  services: ServiceItem[];
}> {
  return withApiFallback("/api/v1/services", loadServicesCatalogCached, {
    tracks: [],
    services: [],
  });
}
