import type { ApiEnvelope } from "@/types/api";

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly body?: unknown
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export function getApiBaseUrl(): string {
  return (process.env.INITD_API_URL ?? "http://127.0.0.1:8000").replace(
    /\/+$/,
    ""
  );
}

export async function fetchApi<T>(
  path: string,
  options?: {
    method?: "GET" | "POST";
    body?: unknown;
    headers?: Record<string, string>;
    timeoutMs?: number;
    cache?: RequestCache;
  }
): Promise<ApiEnvelope<T>> {
  const url = `${getApiBaseUrl()}${path.startsWith("/") ? path : `/${path}`}`;
  const token = process.env.INITD_API_TOKEN;

  const headers: Record<string, string> = {
    Accept: "application/json",
    "Content-Type": "application/json",
    ...(options?.headers ?? {}),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(url, {
    method: options?.method ?? "GET",
    headers,
    body: options?.body !== undefined ? JSON.stringify(options.body) : undefined,
    cache: options?.cache,
    signal: AbortSignal.timeout(options?.timeoutMs ?? 8000),
  });

  const json = (await res.json().catch(() => null)) as ApiEnvelope<T> | null;

  if (!res.ok || !json) {
    throw new ApiError(
      `API request failed (${res.status}) for ${path}`,
      res.status,
      json
    );
  }

  return json;
}

export async function withApiFallback<T>(
  label: string,
  loader: () => Promise<T>,
  fallback: T
): Promise<T> {
  try {
    return await loader();
  } catch (err) {
    console.error(`[initd-api] Failed to fetch ${label}:`, err);
    return fallback;
  }
}
