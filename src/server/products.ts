"use server";

import { functionBaseUrl } from "@neon/env";
import { createRealtime, rawSql } from "@neon/realtime/server";
import { highlightList, type Highlight } from "@/lib/highlights";
import { publicHighlights } from "./highlights";

export async function loadHighlights() {
  const response = await fetch(functionBaseUrl("highlights"), {
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error("Product updates unavailable");
  return highlightList.parse(await response.json());
}

export async function subscribeHighlights() {
  const { NEON_REALTIME_SECRET: secret, DATABASE_URL: database } = process.env;
  if (!secret || !database) throw new Error("Realtime is not configured");
  const realtime = createRealtime({ secret, db: new URL(database).pathname.slice(1) });
  return realtime.seal({ query: rawSql<Highlight>(publicHighlights) });
}
