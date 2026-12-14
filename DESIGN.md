---
name: Koustav Singh Portfolio
description: A Kolkata dusk sky strung with sagging tram wire, over one quiet column of proof.
colors:
  taxi-yellow: "#f2c230"
  taxi-ink: "#6b4d00"
  charcoal: "#161412"
  charcoal-card: "#1e1c19"
  charcoal-raised: "#26231f"
  charcoal-hairline: "#2e2a25"
  bone: "#ece6da"
  bone-muted: "#a39b8e"
  paper: "#e9e8e3"
  paper-card: "#e0dfd8"
  paper-raised: "#dcdad2"
  paper-hairline: "#cbc9c0"
  ink: "#1c1a17"
  ink-muted: "#54514a"
  signal-red: "#b3261e"
  signal-red-dark: "#f2867c"
typography:
  display:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.333
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.556
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.5
  body:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.625
  body-sm:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.43
  meta:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "\"tnum\""
  badge:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.333
rounded:
  cell: "2px"
  lg: "12px"
  xl: "16px"
  full: "9999px"
spacing:
  chip-gap: "8px"
  row: "14px"
  stack: "16px"
  gutter: "20px"
  card: "20px"
  card-wide: "24px"
  section-first: "40px"
  section: "48px"
components:
  button-primary:
    backgroundColor: "{colors.taxi-yellow}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    padding: "6px 14px"
  button-solid:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.charcoal}"
    rounded: "{rounded.full}"
    padding: "8px 20px"
  button-outline:
    textColor: "{colors.bone}"
    rounded: "{rounded.full}"
    padding: "6px 14px"
  chip:
    backgroundColor: "{colors.charcoal-card}"
    textColor: "{colors.bone}"
    rounded: "{rounded.full}"
    padding: "4px 12px"
  badge-live:
    backgroundColor: "rgb(242 194 48 / 0.15)"
    textColor: "{colors.taxi-yellow}"
    typography: "{typography.badge}"
    rounded: "{rounded.full}"
    padding: "2px 8px"
  tab:
    textColor: "{colors.bone-muted}"
    typography: "{typography.body}"
    rounded: "{rounded.full}"
    padding: "6px 12px"
  tab-active:
    backgroundColor: "rgb(242 194 48 / 0.15)"
    textColor: "{colors.bone}"
    rounded: "{rounded.full}"
    padding: "6px 12px"
  card:
    backgroundColor: "{colors.charcoal-card}"
    textColor: "{colors.bone}"
    rounded: "{rounded.xl}"
    padding: "20px"
  input:
    backgroundColor: "{colors.charcoal-card}"
    textColor: "{colors.bone}"
    typography: "{typography.body}"
    rounded: "{rounded.xl}"
    padding: "10px 14px"
  icon-button:
    rounded: "{rounded.lg}"
    size: "32px"
---

# Design System: Koustav Singh Portfolio

## Overview

**Creative North Star: "Tram Wire Dusk"**

The site is a Kolkata evening seen from a rooftop. A full-bleed sky band crosses the top of every page, strung with sagging tram catenary and closed off by a silhouette of north-Kolkata roofs with their water tanks and antenna poles. The sky is tinted by the real hour in Kolkata (night, dawn, day, dusk), it rains when it rains there, and the wires sway once on load as if a tram just passed. Everything below that band is quiet: one narrow column of warm charcoal (or monsoon-washed paper in light theme), bone text, and a single enamel accent, taxi yellow.

The system is compact and personal rather than corporate. Headings are small and casual, sections are short, and proof (a live GitHub graph, a stack wall of real logos, the lead project, real roles) sits a scroll away from the name. Density is moderate: generous vertical rhythm between sections, tight internal spacing within them. Lists are hairline-ruled rows that open on demand, not grids of cards.

Confirmed rejections: no centred hero with a big name and three buttons, and no starfield-and-moon night sky borrowed from the reference site. The sky is Kolkata's, not a generic night.

**Key Characteristics:**
- One full-bleed scene (the sky band, 180px) and one 672px column; nothing else runs edge to edge.
- Taxi yellow is the only accent and means live, active or chosen.
- Flat: no shadows anywhere. Depth is a one-step tonal shift plus hairlines.
- Pills for everything you tap, 16px corners for containers, sagging wires for dividers.
- Live values snap; only the live dot pulses; the wires sway once.
- Every live widget renders nothing when its data is missing, never an empty box.

## Colors

A warm-neutral ground in two themes with a single enamel-yellow accent; every neutral leans warm, nothing is cool grey. Dark is the default theme.

### Primary
- **Taxi Yellow** (taxi-yellow): The one accent. Fills the live dot, the trolley spark in the sky, the active tab tint, the "now" badge on a current role, GitHub contribution levels (at 30 / 55 / 80 / 100% strength over a hairline-colored empty cell), text selection, the focus ring in dark theme, and the single "Email me" action in the header.
- **Taxi Ink** (taxi-ink): The text-safe cut of the accent on paper. In light theme, any text or icon that carries the accent (active tab icon, "now" badge label, link hover underline, success check, input caret, focus ring) uses this instead of raw yellow. In dark theme the same token resolves to taxi yellow.

### Neutral
- **Warm Charcoal** (charcoal): Dark-theme page ground and the rooftop silhouette's fill in dark theme, so the roofs fuse into the page.
- **Charcoal Card** (charcoal-card): Dark-theme surface one step up: cards, chips, inputs, the avatar backing.
- **Charcoal Raised** (charcoal-raised): Dark-theme hover/muted fill (chip and outline-button hover); also the fixed rooftop fill in light theme, which gives the sky a dark, clean bottom edge on paper.
- **Charcoal Hairline** (charcoal-hairline): Dark-theme borders, dividers, empty graph cells, scrollbar.
- **Bone** (bone): Dark-theme text and the solid button fill.
- **Bone Muted** (bone-muted): Dark-theme secondary text: notes, meta, descriptions, inactive tabs.
- **Monsoon Paper** (paper): Light-theme page ground.
- **Paper Card** (paper-card): Light-theme cards, chips, inputs.
- **Paper Raised** (paper-raised): Light-theme hover/muted fill.
- **Paper Hairline** (paper-hairline): Light-theme borders and dividers.
- **Ink** (ink): Light-theme text; also the text on taxi yellow in both themes.
- **Ink Muted** (ink-muted): Light-theme secondary text.
- **Signal Red** (signal-red / signal-red-dark): Form errors only, light and dark cuts.

### Named Rules
**The Taxi Rule.** Taxi yellow marks only what is live, active or chosen, plus the one "Email me" action in the header. It never decorates, never fills a section, never highlights a static stat. If you can't say what is live or chosen about it, it isn't yellow.

**The Taxi-Ink Rule.** Yellow never sets text on paper. Accent-colored text and icons use taxi-ink, which holds 4.5:1 on the light ground and becomes plain yellow in dark theme.

**The Warm Ground Rule.** No pure black, pure white or cool grey. Every neutral is a warm charcoal, bone or paper value from the token set.

## Typography

**Display Font:** Schibsted Grotesk (with system-ui, sans-serif)
**Body Font:** Schibsted Grotesk (with system-ui, sans-serif)

**Character:** One sturdy, slightly newsprint grotesk doing every job. It reads like a local signboard set carefully: plain, warm, a little tight at the top sizes.

### Hierarchy
- **Display** (600, 1.5rem, 1.333): The name in the header and the lead project's title on its face-out card. Tracked in to -0.025em. Never larger; the sky does the shouting.
- **Headline** (600, 1.125rem, 1.556): Section headings ("About", "Right now", "Selected work"), small and casual, tracked -0.02em, optionally followed by a one-line muted note in body-sm.
- **Title** (500, 1rem, 1.5): Row titles: role, project, win, degree.
- **Body** (400, 15px, 1.625): Paragraphs, descriptions, testimonials, role bullets. Capped at 60–64ch.
- **Body Small** (400, 0.875rem): Section notes, chip and button labels, captions, form labels.
- **Meta** (400, 13px, tabular numerals): Dates, durations, locations, tech lists, the header instrument line.
- **Badge** (500, 0.75rem): The "now" badge on a current role.

### Named Rules
**The One Family Rule.** One typeface. Hierarchy comes from four size steps (24 / 18 / 15 / 13px) and three weights (600 / 500 / 400), never from a second face or from all-caps labels.

**The Snap Numerals Rule.** Every number that changes or lines up (time, temperature, dates, durations, contribution counts, phone number) is set in tabular numerals, so values snap in place instead of jittering.

## Layout

A single centred column, 672px wide with 20px gutters, holds everything below the sky. The sky band is the only full-bleed element: 180px tall, absolutely positioned behind the header, with an instrument line on top (live dot, "Kolkata", temperature and condition, local time on the left; resume and theme icon buttons on the right). The 72px avatar sits 96px below the instrument line, overlapping the roofline, ringed with a 4px border in the page color so it cuts out of the scene. Name, handle line, the two header actions, then the tab nav follow in the column.

Vertical rhythm: sections are 48px apart (40px for the first), a heading sits 16px above its content, and sections are grouped by a short Wire divider rather than by background bands. Rows inside lists are 14–16px tall in padding and separated by hairlines, with a hairline above the first and below the last.

Responsive behavior is mostly the column narrowing. At the 640px breakpoint the GitHub graph drops to its latest 26 weeks on phones, project spines hide their tech summary, and card padding steps from 24px down to 20px. The tab nav scrolls horizontally rather than wrapping.

### Named Rules
**The One Column Rule.** Only the sky goes edge to edge. Every section, list and card lives inside the 672px column.

## Elevation & Depth

The system is flat. There are no box-shadows anywhere. Depth comes from a one-step tonal shift (page ground to card surface) and 1px hairline borders. The only spatial effect is in the sky scene itself: layered gradient, wires and the rooftop silhouette, and the avatar overlapping that silhouette.

### Named Rules
**The No-Shadow Rule.** Surfaces never cast shadows, at rest or on hover. Hover changes fill or text color; it never lifts.

## Shapes

Three corner values and one line. Everything tappable at chip or button scale is a full pill (9999px): chips, link pills, the tab indicator, buttons, badges, footer icon buttons, the avatar. Containers (the face-out project card, the sent-message panel, text inputs) take gently rounded 16px corners. The header's 32px icon buttons use 12px. Contribution cells are near-square at 2px.

Dividers echo the catenary. Between section groups sits the Wire: a 112×12px sagging quadratic hairline, centred, in muted text at 40% opacity. Within lists, plain 1px hairlines in the border color.

### Named Rules
**The Pill-and-Wire Rule.** Tap targets are pills, containers are 16px, and separation is a hairline or a sagging wire. No square buttons, no boxed sections.

## Components

### Buttons
Tactile but unshowy: pills with a short label and a 14px leading icon.
- **Shape:** Full pill (9999px).
- **Primary:** Taxi yellow fill, ink text, 600 weight, 6px 14px padding. Used once: "Email me" in the header. Hover brightens slightly (brightness 105%).
- **Solid:** Foreground fill (bone in dark, ink in light) with page-colored text. The form's "Send message" (8px 20px, 600 weight) and a project's live-site link. Hover drops to 90% opacity; disabled sits at 60%.
- **Outline:** 1px hairline border, transparent fill, 500 weight. "Resume", "Source", "Send another message". Hover fills with the raised neutral.
- **Icon button:** 32px square, 12px corners, translucent white fill tuned per sky phase; brightens on hover. Header only.
- **Focus:** Every interactive element shows a 2px solid outline in the ring color (taxi-ink on paper, yellow on charcoal), offset 2px.

### Chips
- **Link chip:** Card fill, 1px hairline border, full pill, 4px 12px, body-sm, 14px icon. Social links ("Find me"). Hover fills with the raised neutral.
- **Stack chip:** Same shape, non-interactive, with the tool's real logo as a 14px mask in current text color at 80% opacity. Logos are monochrome; they take the text color, never their brand colors.
- **Live badge:** Yellow at 15% fill, taxi-ink text, badge type, with a pulsing 6px live dot. Only on a role whose end is "Present".

### Cards / Containers
- **Corner Style:** 16px.
- **Background:** Card surface, one tonal step off the ground.
- **Shadow Strategy:** None (see Elevation & Depth).
- **Border:** 1px hairline.
- **Internal Padding:** 20px, 24px from 640px up.

### Inputs / Fields
- **Style:** Card fill, 1px input-hairline border, 16px corners, 10px 14px padding, body type, caret in taxi-ink. Label above in body-sm muted text.
- **Focus:** Outline removed, replaced by a 2px ring in the ring color.
- **Error:** Border turns signal red, a 12px signal-red message appears below with role="alert". Submit errors show as a 12px-cornered panel at 10% red.

### Navigation
- **Tab nav:** Three pill tabs (home, projects, experience), each a 16px icon plus label in body type. Inactive tabs are muted and go to full text color on hover. The active tab gets a pill of yellow at 15% with a yellow hairline ring at 40%, its icon in taxi-ink, label at 500 weight. The indicator slides between tabs on a soft spring (bounce 0.15, 0.45s); it is the only animated transition in the nav. Scrolls horizontally on narrow screens.
- **Footer:** Wire divider, a one-line sign-off, a row of 36px round icon-only social links, and a 12px copyright line, all centred and muted.

### Sky Band (signature)
The header scene. A three-stop vertical gradient chosen by Kolkata hour (night 20:00–05:00, dawn 05:00–07:00, day 07:00–16:00, dusk 16:00–20:00), with a multiply-blended grey veil when it is cloudy and falling 1px rain streaks when it is raining. Over it, the catenary: two thin feeder wires, the heavier contact-wire pair (2.6px and 1.8px) with droppers, and span wires running out past the edges, all swaying once on load (1.6s, ease-out-expo). One yellow spark marks the trolley's contact point and pulses with the live dot. The rooftop silhouette closes the band. Instrument text and icon buttons take their ink and fill from the sky phase, so they stay legible on a pale day sky and a dark night one.

### Face-out and Spines (signature)
Projects are a rack. The lead project is turned face-out as the one card: display-size title, body description, meta-size tech list, link pills. The rest are spines: a hairline-ruled list of native disclosure rows, each a title, a muted three-tech summary (from 640px), and a chevron that rotates 180° when open. Work history uses the same spine pattern with dates and duration right-aligned in meta type; the two most recent roles start open.

### Live Widgets
The header instrument line, the GitHub contribution graph and the Spotify line each own one live value with its state. Each renders nothing if its data is missing; no skeletons, no "unavailable" boxes.

## Do's and Don'ts

### Do:
- **Do** keep taxi yellow (#f2c230) to live, active or chosen states, plus the one header "Email me" action.
- **Do** use taxi-ink (#6b4d00 on paper) for any accent-colored text or icon in light theme.
- **Do** set dates, times, durations and counts in tabular numerals.
- **Do** separate section groups with the sagging Wire and list rows with 1px hairlines.
- **Do** make every tappable chip, tab and button a full pill, and every container 16px.
- **Do** keep motion to the grammar: one wire sway on load, the sliding tab indicator, the pulsing live dot, and values that snap. Everything flattens under prefers-reduced-motion.
- **Do** let a live widget disappear entirely when its data is unavailable.

### Don't:
- **Don't** add box-shadows or hover lifts; the system is flat.
- **Don't** introduce a second accent hue, cool greys, pure black or pure white.
- **Don't** use yellow to decorate or to highlight static facts.
- **Don't** add a starfield or moon to the sky, or swap the Kolkata scene for a generic night.
- **Don't** open a page with a centred hero, big name and three buttons.
- **Don't** add a second typeface or all-caps labels above headings.
- **Don't** run anything but the sky band full-bleed.
