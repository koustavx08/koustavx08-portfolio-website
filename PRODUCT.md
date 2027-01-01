# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Mixed audience, recruiters first. The priority visitor is a recruiter or hiring manager evaluating Koustav Singh for full-stack / SDE roles: they skim fast, on desktop or phone, and want proof of shipped work, real roles, and a way to reach him in under a minute. Secondary visitors are founders and clients considering him for a build, and hackathon / developer-community people who know him from events.

## Product Purpose

A personal portfolio for Koustav Singh, a full-stack and Web3 engineer and student (B.Tech IT, Techno Main Salt Lake, 2024–2028) based in Kolkata. It exists to get him interviews and collaborations. Success: a visitor understands who he is and what he has shipped within the first viewport, can reach projects and experience in one tap, and contacts him or opens his resume.

## Positioning

Someone who both ships production software (co-founder of akipoly, full-stack work at Modelsuite.ai, AI and backend internships) and leads developer communities in Kolkata (CalTech Circle, DropoutHacks, React Kolkata, Machine Learning Kolkata, GSSoC mentoring), with hackathon wins to back it. Builder and organiser at once, rooted in Kolkata.

## Operating Context

Visitors arrive from a resume link, LinkedIn, GitHub, or event networking, often on a phone. Recruiters compare several portfolios in a sitting. The site is a Next.js app deployed on Vercel at https://koustavx08.runs-on.dev.

## Capabilities and Constraints

- Next.js 16 App Router, React 19, Tailwind CSS v4, shadcn/ui primitives, `motion`, pnpm. All content lives in `data/resume.ts` and `data/testimonials.ts`.
- Structure (confirmed): a short home page plus separate `/projects` and `/experience` pages, switched by a tab nav.
- Live features (confirmed): GitHub contribution graph for `koustavx08`, a Kolkata local time + weather line, skills as a wall of real tech logos, and Spotify now-playing (requires the owner's Spotify developer credentials; must degrade quietly when they are absent).
- Contact form posts to `/api/contact` and sends through Resend.
- Light and dark themes via `next-themes`.

## Brand Commitments

- Name: Koustav Singh, handle `koustavx08`. His GitHub avatar (an illustrated portrait) is his current identity mark; the site loads it from GitHub.
- Reference the owner made binding: the feel of https://subham12r.dev/ (a compact single column, sky header, tab nav, small casual headings, link chips, live widgets), executed with his own identity, palette and header scene. It must read as his site, not a copy.

## Evidence on Hand

- Roles, projects, education, leadership, achievements: `data/resume.ts`.
- Two real testimonials with photos: `data/testimonials.ts`, `public/images/testimonials/`.
- Resume PDF: `public/resume.pdf`.
- No project screenshots exist yet; do not fabricate them. No blog or gallery content exists; do not add those tabs.
- Metrics in role bullets are his own claims from the resume; reuse them verbatim, never inflate.

## Product Principles

1. Proof before personality: shipped work and real roles are reachable in one tap from the first viewport.
2. Personal, not corporate: casual voice and live details make it feel like a person, without burying the facts recruiters need.
3. Every live widget degrades to nothing, never to a broken box.
4. Content stays in data files; pages only render it.

## Accessibility & Inclusion

Keep the existing skip link, keyboard-reachable nav, visible focus, reduced-motion support, and WCAG AA contrast in both themes.
