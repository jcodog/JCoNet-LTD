import { neon } from "@neondatabase/serverless";
import { highlightList } from "../lib/highlights";
import { publicHighlights } from "../server/highlights";

export default async function highlights(request: Request) {
  if (request.method !== "GET") return new Response(null, { status: 405, headers: { Allow: "GET" } });
  try {
    const sql = neon(process.env.DATABASE_URL!);
    const rows = await sql.query(publicHighlights);
    return Response.json(highlightList.parse(rows), { headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json({ error: "Product updates unavailable" }, { status: 503 });
  }
}
