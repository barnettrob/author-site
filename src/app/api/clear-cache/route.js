import { POST as revalidate } from "../cache/revalidate/route";

export const runtime = "nodejs";

export async function POST(request) {
  return revalidate(request);
}
