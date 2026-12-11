import { getAuth } from "@/lib/betterAuth/next";

function handle(request: Request) {
  if (!process.env.BETTER_AUTH_SECRET || !process.env.DATABASE_URL) {
    return Response.json({ error: "Authentication unavailable" }, { status: 503 });
  }
  return getAuth().handler(request);
}

export { handle as GET, handle as POST };
