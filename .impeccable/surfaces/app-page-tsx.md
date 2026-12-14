---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: ["app/projects/page.tsx","app/experience/page.tsx","app/layout.tsx"]
---

## Scope

Whole portfolio: home (`/`), `/projects`, `/experience`, sharing one header in `app/layout.tsx`. Mode: Experience. Audience: recruiters first, then founders and community people. The job is to see who Koustav is and what he has shipped, open projects or experience in one tap, and reach him.

Pinned by owner: the feel of subham12r.dev (a compact single column, sky header, tab nav, casual headings, chips, live widgets) with his own identity. Live features: Kolkata time + weather, GitHub contribution graph, tech logo wall, Spotify now-playing (hidden without credentials).

## Direction contract

THESIS: A Kolkata dusk sky strung with sagging tram catenary, the one thing every visitor remembers. Refuses the centred hero with a big name and three buttons, and borrows the reference's night sky only as the setting for Kolkata's wires and rooftops.

OWN-WORLD: Warm charcoal ground (dusk indigo-violet sky band; light theme: cool monsoon-washed paper), bone text, taxi-yellow enamel as the only accent, reserved for live, active or chosen. Thin catenary lines and wire hangers; the sky ends on a north-Kolkata rooftop silhouette (flat roofs, water tanks, antenna poles) that gives the band a clean edge in both themes. Pill chips, hairline dividers that echo the wires.

STORY: The visitor sees a real person in Kolkata right now (time, weather, live sky), reads what he does, sees proof (GitHub graph, stack, lead project, roles), then emails or opens his resume.

FIRST VIEWPORT: Full-width sky band (260px), inspired by the reference header at the owner's request: night sky with stars and a crescent moon in the dark theme, hazy day sky with the sun in the light theme, tram wires crossing, a rooftop silhouette fading into the page. Instrument line top-left in the column (live dot, Kolkata, temperature and condition, time); resume and theme square buttons at the viewport top-right. Then the 64px avatar beside the name and `@koustavx08` tagline, then the tab nav (home, projects, experience) with the active tab in taxi yellow, then About with the email and resume links as the primary action.

FORM: candidate 3 of 7 (Tram Wire Dusk); seed:1cfa6250db096295. Raises: an identity mark persisting across pages (livery); each live widget owns one truth as a value with its state (six-pack); lead project face-out, rest as spines (pulp rack). Signature interaction: the sky's tint and rain react to live Kolkata weather and hour; the wires sway once on load. Motion grammar: one load sway; tab indicator slides; values snap.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved

Spotify needs SPOTIFY_CLIENT_ID / SPOTIFY_CLIENT_SECRET / SPOTIFY_REFRESH_TOKEN from the owner. No project screenshots yet.
