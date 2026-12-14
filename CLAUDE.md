# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Single-page personal portfolio: Next.js 16 (App Router), React 19, Tailwind CSS v4, shadcn/ui (new-york), `motion` for animation. Package manager is pnpm.

## Commands

```bash
pnpm dev         # dev server
pnpm build       # production build
pnpm typecheck   # tsc --noEmit
```

No test suite and no linter are configured. `pnpm typecheck` plus `pnpm build` is the verification step.

## Architecture

**Content lives in data, not components.** `data/resume.ts` exports one `DATA` object (profile, navbar, contact, stack, work, projects, education, leadership, achievements), typed via `satisfies` against interfaces in `lib/types.ts`. `data/testimonials.ts` holds testimonials. Editing portfolio content means editing these files; section components only render them.

**Dates** are stored as sortable `"YYYY-MM"` strings (or `"Present"`). Never hardcode formatted date labels: sections sort with `parseDateLabel` and render with `formatDateRange` from `lib/date.ts`. Achievements carry a separate `sortDate`.

**Pages.** Five routes share one header: `/` (about, links, live widgets, stack, highlights, testimonials, contact), `/projects` (projects plus live open-source PRs), `/experience` (work, education), `/community` (community roles, wins), `/blog` (Medium posts from the RSS feed via `lib/medium.ts`). `app/layout.tsx` renders `SiteHeader` (sky band, live Kolkata time/weather, identity, `TabNav` built from `DATA.navbar`) and `Footer` around each page. Sections use the `Section` and `Wire` helpers in `components/section.tsx`.

**Live data** is fetched server-side with `next: { revalidate }` and every widget renders nothing on failure: weather from Open-Meteo (`site-header.tsx`), contributions from github-contributions-api.jogruber.de (`github-graph.tsx`), Spotify (`now-playing.tsx`, only when `SPOTIFY_*` env vars are set), open-source PRs from the GitHub API (`oss-contributions.tsx`). Stack logos are simple-icons SVGs self-hosted in `public/stack/`, applied as CSS masks so they take the text color; `DATA.stack[].slug` is the simple-icons id.

**Metadata** in `app/layout.tsx`, plus `app/sitemap.ts` and `app/robots.ts`, derive from `DATA` (`url`, `name`, `headline`, `description`, `avatarUrl`). Theme via `next-themes` (default dark, class-based). Design context lives in `PRODUCT.md` and `.impeccable/`; taxi yellow (`--primary`, text-safe variant `--taxi-ink`) is reserved for live, active or chosen states.

**Server vs client.** Sections are Server Components by default. Only interactive pieces are `"use client"`: the contact form, `TabNav`, `ThemeToggle`, and `LiveClock`.

**Contact form.** `components/contact-section.tsx` POSTs to `app/api/contact/route.ts`, which validates input, rate-limits per IP with an in-memory map (per-instance only, by design), escapes HTML, and sends via Resend to `DATA.contact.email`. Env vars (see `.env.example`): `RESEND_API_KEY` (required), `CONTACT_FROM_EMAIL` (optional, falls back to Resend's test sender), `SPOTIFY_CLIENT_ID` / `SPOTIFY_CLIENT_SECRET` / `SPOTIFY_REFRESH_TOKEN` (optional).

**Styling.** No component library is installed (shadcn's `components.json` is kept for adding primitives later). Styles and theme tokens live in `app/globals.css` (Tailwind v4, no `tailwind.config`).

## Conventions

- Code uses `// ponytail:` comments to mark deliberate simplifications and their known limits. Keep the simplicity; read the comment before "fixing" one.
- Static assets (resume PDF, avatar, testimonial photos) live in `public/` and are referenced by path from `DATA`.
