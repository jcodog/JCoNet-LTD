# JCoNet LTD

The Next.js site at [jconet.co.uk](https://jconet.co.uk) features CodStats, Cleo and the JCoNet community.

## Development

Use Bun 1.3.14. Run `bun install --frozen-lockfile`, then `bun run dev`. The homepage includes static descriptions for development without credentials. Use `bun run lint`, `bun run typecheck` and `bun run build` before shipping. The explicit checker runs TypeScript 7. The Next.js and ESLint tooling uses the TypeScript 6 API.

## Neon

Link the intended branch with the Neon CLI. Keep `.neon` and `.env.local` local. Verify the selected branch before running any commands that change a database or provision services.

- `bun run db:generate` creates migrations from the Drizzle schema. Review the SQL, then use `bun run db:migrate` with the direct `DATABASE_URL_UNPOOLED`. The first migration expects an empty database.
- `neon deploy` applies `neon.ts` to the linked branch and pulls environment variables. On a fresh branch, configure the database first or migrate before serving traffic.
- `src/functions/highlights.ts` reads published descriptions from Postgres with the injected `DATABASE_URL`. Next resolves the function through `NEON_BRANCH_ID` and `NEON_FUNCTION_HOST_SUFFIX`. TanStack Query loads its validated response.
- Realtime uses the same fixed SELECT. Next seals it using `NEON_REALTIME_SECRET` and the database name from `DATABASE_URL`. Only the sealed query and `NEON_REALTIME_URL` reach the browser. Set the URL before building. Changes to published rows appear on open pages. Unpublishing a row restores its local description.
- The logo download reads only `uploads/brand/jconet-logos-v1.zip` from the private bucket. Upload the SVG and PNG folders as a ZIP to that key when setting up a new environment. The route uses `AWS_ENDPOINT_URL_S3`, `AWS_REGION`, `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY` on the server.
- The existing Better Auth route requires `BETTER_AUTH_SECRET` and the pooled `DATABASE_URL`. Set `NEXT_PUBLIC_SITE_URL` for each environment and use `COOKIE_DOMAIN` only for intentional cross-subdomain cookies. Email verification is required. Configure verification delivery before accepting registrations.

Set the same branch's environment variables on the Next.js host. Deploying Neon services does not publish the website.
