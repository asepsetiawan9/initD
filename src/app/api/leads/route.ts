import { NextResponse, type NextRequest } from "next/server";
import { ApiError, fetchApi } from "@/services/api/client";

function extractForwardedHeaders(request: NextRequest): Record<string, string> {
  const forwarded: Record<string, string> = {};
  const xff = request.headers.get("x-forwarded-for");
  const realIp = request.headers.get("x-real-ip");
  const userAgent = request.headers.get("user-agent");

  const clientIp = xff?.split(",")[0]?.trim() || realIp?.trim();
  if (clientIp) {
    forwarded["X-Forwarded-For"] = clientIp;
  }
  if (userAgent) {
    forwarded["User-Agent"] = userAgent;
  }

  return forwarded;
}

export async function GET(request: NextRequest) {
  try {
    const response = await fetchApi<{ form_token: string }>(
      "/api/v1/leads/challenge",
      {
        headers: extractForwardedHeaders(request),
        cache: "no-store",
      }
    );

    return NextResponse.json(response, { status: 200 });
  } catch (err) {
    if (err instanceof ApiError) {
      return NextResponse.json(
        err.body ?? { message: err.message },
        { status: err.status }
      );
    }

    return NextResponse.json(
      { message: "Gagal menyiapkan formulir." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    const parsed = (await request.json()) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json(
        { message: "Payload JSON tidak valid." },
        { status: 400 }
      );
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { message: "Format JSON tidak valid." },
      { status: 400 }
    );
  }

  try {
    const response = await fetchApi<{ uuid?: string; message?: string }>(
      "/api/v1/leads",
      {
        method: "POST",
        headers: extractForwardedHeaders(request),
        body,
        cache: "no-store",
      }
    );

    return NextResponse.json(response, { status: 201 });
  } catch (err) {
    if (err instanceof ApiError) {
      return NextResponse.json(
        err.body ?? { message: err.message },
        { status: err.status }
      );
    }

    return NextResponse.json(
      { message: "Gagal mengirim permintaan. Silakan coba lagi." },
      { status: 500 }
    );
  }
}
