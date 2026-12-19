import { createHmac, timingSafeEqual } from "crypto";
import { revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";

const TOLERANCE_SECONDS = 300;

export async function POST(request: NextRequest) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret) {
    return NextResponse.json(
      { ok: false, message: "REVALIDATE_SECRET is not configured" },
      { status: 500 }
    );
  }

  const timestampHeader = request.headers.get("x-initd-timestamp") ?? "";
  const signatureHeader = request.headers.get("x-initd-signature") ?? "";
  const rawBody = await request.text();

  const timestamp = Number(timestampHeader);
  if (!Number.isFinite(timestamp) || !signatureHeader) {
    return NextResponse.json(
      { ok: false, message: "Missing signature headers" },
      { status: 401 }
    );
  }

  const nowSeconds = Math.floor(Date.now() / 1000);
  if (Math.abs(nowSeconds - timestamp) > TOLERANCE_SECONDS) {
    return NextResponse.json(
      { ok: false, message: "Expired signature timestamp" },
      { status: 401 }
    );
  }

  const expectedSignature = createHmac("sha256", secret)
    .update(`${timestampHeader}.${rawBody}`)
    .digest("hex");

  const actualBuf = Buffer.from(signatureHeader, "utf8");
  const expectedBuf = Buffer.from(expectedSignature, "utf8");

  if (
    actualBuf.length !== expectedBuf.length ||
    !timingSafeEqual(actualBuf, expectedBuf)
  ) {
    return NextResponse.json(
      { ok: false, message: "Invalid signature" },
      { status: 401 }
    );
  }

  let parsed: { tags?: unknown } = {};
  try {
    parsed = JSON.parse(rawBody) as { tags?: unknown };
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON payload" },
      { status: 400 }
    );
  }

  const tags = Array.isArray(parsed.tags)
    ? parsed.tags.filter((t): t is string => typeof t === "string" && t.length > 0 && t.length <= 256)
    : [];

  for (const tag of tags) {
    revalidateTag(tag, { expire: 0 });
  }

  return NextResponse.json({
    ok: true,
    revalidated: tags,
    timestamp: nowSeconds,
  });
}
