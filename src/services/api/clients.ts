import { cacheLife, cacheTag } from "next/cache";
import type { ApiClient } from "@/types/api";
import type { ClientItem } from "@/types";
import { fetchApi, withApiFallback } from "./client";
import { mapClients } from "./mappers";

async function loadClientsCached(): Promise<ClientItem[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("clients");

  const res = await fetchApi<ApiClient[] | { clients?: ApiClient[] }>(
    "/api/v1/clients"
  );
  const list = Array.isArray(res.data) ? res.data : (res.data?.clients ?? []);
  return mapClients(list);
}

export async function getClients(): Promise<ClientItem[]> {
  return withApiFallback("/api/v1/clients", loadClientsCached, []);
}
