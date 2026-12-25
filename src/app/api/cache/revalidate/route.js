import { revalidateTag } from "next/cache";
import { CONTENTFUL_TAGS } from "../../../../lib/contentful";

export const runtime = "nodejs";

const allowedTags = new Set(Object.values(CONTENTFUL_TAGS));

export async function POST(request) {
  const secret = process.env.API_CACHE_TOKEN;
  if (!secret) {
    return Response.json({ error: "Cache revalidation is not configured." }, { status: 503 });
  }

  const [scheme, token, ...extra] =
    request.headers.get("authorization")?.trim().split(/\s+/) || [];
  if (scheme !== "Basic" || !token || extra.length > 0 || token !== secret) {
    return Response.json({ result: "Invalid Request" }, { status: 401 });
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return Response.json({ error: "Provide one or more valid cache tags." }, { status: 400 });
  }

  const tags = payload.tags ?? (payload.tag ? [payload.tag] : null);
  if (
    !Array.isArray(tags) ||
    tags.length === 0 ||
    tags.some(tag => typeof tag !== "string" || !allowedTags.has(tag))
  ) {
    return Response.json(
      { error: "Provide one or more valid cache tags.", allowedTags: [...allowedTags] },
      { status: 400 }
    );
  }

  for (const tag of tags) {
    revalidateTag(tag, { expire: 0 });
  }

  return Response.json({
    message: `Cache cleared for tag: ${tags.join(", ")}`,
  });
}
