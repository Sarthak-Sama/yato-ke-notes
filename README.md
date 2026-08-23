# Yato's Notes

Yato's Notes is a Next.js App Router blog with public posts and a single owner session. The interface is intentionally left minimal here; the server layer already exposes the routes, protected mutations, validation, and safe GitHub-flavored Markdown renderer that the UI uses.

## Local setup

1. Install Node.js 20.9 or newer and run `npm install`.
2. Copy `.env.example` to `.env.local` and provide a Neon PostgreSQL connection string, the owner email, and a long random `AUTH_SECRET`.
3. Run `npm run db:migrate` to apply the committed Drizzle migration.
4. Start the app with `npm run dev`.

Useful checks are `npm run lint`, `npm run typecheck`, `npm test`, `npm run test:e2e`, and `npm run build`. Run `npx playwright install chromium` once before the browser suite. It starts its own local development server and uses an in-memory fixture; it never reads `DATABASE_URL` or requires an owner credential.

## Database and deployment

The Drizzle schema lives in `src/db/schema.ts`; migrations are committed in `drizzle/`. After a schema change, run `npm run db:generate`, review the generated SQL, commit it, then run `npm run db:migrate` against the intended database.

For Vercel, set the production `DATABASE_URL`, `OWNER_EMAIL`, and `AUTH_SECRET` environment variables in the project settings. `DATABASE_URL` must be a PostgreSQL URL reachable from Vercel, typically Neon’s pooled URL with SSL enabled. Run `npm run db:migrate` with that production `DATABASE_URL` before using the deployment; the build command does not run migrations. Keep `OWNER_EMAIL` and `AUTH_SECRET` server-only; neither is exposed through a `NEXT_PUBLIC_` variable. Vercel can use the repository's default `npm run build` command and does not need a `vercel.json` file for this Next.js app.

## Server interfaces

`src/lib/posts` exports the post repository contract, `PostService`, validation, and slug helpers. The service produces unique slugs at creation and preserves them on updates. `src/app/actions/posts.ts` contains the owner-protected create, update, and delete handlers; deletion requires the literal confirmation value `DELETE`.

`src/lib/auth` exports signed seven-day session helpers and owner route protection. Login accepts an email only when its trimmed, lowercase form equals `OWNER_EMAIL`; the resulting cookie is signed, HTTP-only, same-site lax, production-secure, and scoped to the app.
