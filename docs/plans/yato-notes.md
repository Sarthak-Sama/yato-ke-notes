# Yato's Notes implementation plan

## Global constraints

- Build a Next.js App Router application using TypeScript and Tailwind CSS only for UI styling; do not add a UI component library.
- Public visitors may only read posts. Owner routes and every mutation must require the configured owner session.
- Use PostgreSQL through Drizzle ORM, with `DATABASE_URL` compatible with Neon/Vercel. Post fields are `id`, `slug`, `title`, `excerpt`, `markdown`, `publishedAt`, `createdAt`, and `updatedAt`.
- Login deliberately grants access when a submitted email exactly matches `OWNER_EMAIL`; use a signed, HTTP-only, secure, same-site session cookie with `AUTH_SECRET`. Do not expose the owner email.
- Markdown preview and public rendering must be GitHub-flavored Markdown and must not render unsafe raw HTML.
- Visual direction: a responsive field notebook—warm paper, charcoal ink, muted moss/rust accents, imperfect borders, no external UI library, semantic accessible HTML, keyboard focus, readable contrast, and reduced-motion support.
- Owner editing supports title, optional excerpt, and required Markdown body. Newest posts appear first; creation derives a stable unique slug; editing preserves it. Browser drafts autosave and clear after publish.
- Use `/`, `/posts/[slug]`, `/owner/login`, `/owner`, `/owner/new`, and `/owner/posts/[id]`. `Yato's Notes` is the default site title.
- Do not add comments, public accounts, tags, search, cover-image uploads, scheduled publishing, or server-side drafts.

## Task 1: Foundation, persistence, and owner workflows

Create the initial project and production-ready server layer.

- Scaffold a current stable Next.js App Router + TypeScript + Tailwind project in this repository, retaining the `docs/plans` folder and `.gitignore`.
- Add the minimal dependencies for Drizzle + Neon PostgreSQL, Zod validation, signed sessions, and safe GitHub-flavored Markdown rendering. Do not add an external UI component library.
- Define the posts schema and migration configuration. Provide a repository/data layer for newest-first public reads, ID and slug lookup, create, update, and delete.
- Define server-side input validation: title required (1–120 characters), excerpt optional (max 280 characters), Markdown required, and a derived unique slug that remains stable after edits.
- Implement signed cookie session helpers and route protection. Login compares a trimmed, lowercased submitted email to `OWNER_EMAIL`; a match creates a 7-day cookie; logout clears it. The cookie must be `httpOnly`, `sameSite=lax`, secure in production, and signed with `AUTH_SECRET`.
- Implement server actions or equivalent server-only mutation handlers for login/logout and protected post create/update/delete. Delete must require an explicit confirmation value from the client.
- Supply `.env.example`, Drizzle migration scripts, and a concise README explaining local setup plus Vercel + Neon environment setup and migration execution.
- Write focused tests for validation, unique slugs, session verification/expiry, and repository/service behavior without requiring a live production database.
- Run lint, type check, unit tests, and production build. Commit only task changes.

## Task 2: Field-notebook public site and Markdown editor

Build the full visual experience on top of Task 1.

- You must use the `frontend-design` skill at `/Users/yato_sar/.agents/skills/frontend-design/SKILL.md` before implementing visible UI. Follow it exactly: inspect structure, use custom components and Tailwind only, preserve accessibility, and verify the rendered UI in a browser.
- Build the public home page listing posts newest-first with title, date, and optional excerpt; include intentional empty, loading/error, and not-found states.
- Build `/posts/[slug]` with readable Markdown typography, date metadata, safe GFM rendering, and page metadata. Use the server layer from Task 1.
- Build owner login, dashboard, create, and edit pages using the exact protected routes from the global constraints. The dashboard exposes create, edit, and delete with an explicit confirmation interaction.
- Build a Markdown editor with title and excerpt inputs, a desktop 50/50 real-time write/preview split, and mobile Write/Preview tabs. Reuse the same safe GFM renderer used by public post pages.
- Add debounced localStorage draft persistence for both new and edit flows. If a stored draft is newer than server data, let the owner restore or discard it. Clear the saved draft after a successful create or update.
- Establish the field-notebook design across pages: warm paper background, ink-like type hierarchy, muted accents, imperfect separators, responsive content widths, focus-visible states, and reduced-motion behavior.
- Add UI-focused tests where practical and browser-test the primary reader and owner flows. Run lint, type check, tests, and production build. Commit only task changes.

## Task 3: Quality gates and deployment readiness

Complete cross-cutting validation and production hardening without expanding product scope.

- Add or complete Playwright coverage for: denied owner route access, email-match login, public latest-first ordering, create with live preview, restored local draft, edit preserving slug, delete confirmation, and public post rendering.
- Add a test fixture/mocking strategy so browser tests do not require user credentials or a live Neon project.
- Verify unsafe Markdown HTML is not rendered in preview or public pages, form errors are announced accessibly, and site metadata/not-found behavior work.
- Audit the Vercel deployment configuration and README instructions against the actual scripts and environment variables. Do not deploy, provision a cloud database, or push remotely.
- Run the complete validation suite, fixing only defects uncovered by the tests. Commit only task changes.
