import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "@/server/db/schema";

function createAuth() {
  const { DATABASE_URL, BETTER_AUTH_SECRET, NEXT_PUBLIC_SITE_URL, COOKIE_DOMAIN } = process.env;
  if (!DATABASE_URL || !BETTER_AUTH_SECRET) throw new Error("Authentication is not configured");
  const db = drizzle(DATABASE_URL, { schema });
  return betterAuth({
    secret: BETTER_AUTH_SECRET,
    baseURL: NEXT_PUBLIC_SITE_URL || "https://jconet.co.uk",
    database: drizzleAdapter(db, { provider: "pg", schema }),
    emailAndPassword: { enabled: true, requireEmailVerification: true },
    advanced: {
      crossSubDomainCookies: COOKIE_DOMAIN ? { enabled: true, domain: COOKIE_DOMAIN } : undefined,
    },
  });
}

let auth: ReturnType<typeof createAuth> | undefined;
export function getAuth() {
  return auth ??= createAuth();
}
