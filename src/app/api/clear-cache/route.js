import { revalidateTag } from "next/cache";
import { CONTENTFUL_TAGS } from "../../../lib/contentful";

export const runtime = "nodejs";

const allowedTags = new Set(Object.values(CONTENTFUL_TAGS));

export async function POST(request) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret) {
    return Response.json({ error: "Cache revalidation is not configured." }, { status: 503 });
  }

  if (request.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  const tags = payload?.tags ?? (payload?.tag ? [payload.tag] : null);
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

  return Response.json({ revalidated: tags });
}
