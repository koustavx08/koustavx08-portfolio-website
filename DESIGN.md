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
  note:
    fontFamily: "Caveat, cursive"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "0"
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

<!-- impeccable:design-map -->
Name: Koustav Singh Portfolio
Colors: primary: taxi-yellow #f2c230; neutral: charcoal #161412; error: signal-red #b3261e; primary: taxi-ink #6b4d00; neutral: charcoal-card #1e1c19; neutral: charcoal-raised #26231f (+10 more in the sidecar)
Fonts: Schibsted Grotesk (display, headline, title, body, body-sm, meta, badge); Caveat (note)
Spacing: chip-gap 8px, row 14px, stack 16px, gutter 20px, card 20px, card-wide 24px, section-first 40px, section 48px
Radius: cell 2px, lg 12px, xl 16px, full 9999px
North Star: "Tram Wire Dusk"
Rules:
- The Taxi Rule. Taxi yellow marks only what is live, active or chosen.
- The Taxi-Ink Rule. Yellow never sets text on paper.
- The Warm Ground Rule. No pure black, pure white or cool grey.
- The One Family Rule. One typeface for the interface: Schibsted Grotesk. Caveat is the single exception, only for the handwritten margin notes (.hand-note).
- The Snap Numerals Rule. Every number that changes or lines up (time, temperature, dates, durations, contribution counts, phone number) is set in tabular numerals, so values snap in place instead of jittering.
- The One Column Rule. Only the sky goes edge to edge.
- The No-Shadow Rule. Surfaces never cast shadows, at rest or on hover.
- The Pill-and-Wire Rule. Tap targets are pills, containers are 16px, and separation is a hairline or a sagging wire.
Don't:
- Don't add box-shadows or hover lifts; the system is flat.
- Don't introduce a second accent hue, cool greys, pure black or pure white.
- Don't use yellow to decorate or to highlight static facts.
- Don't drop the tram wires, rooftops or live Kolkata line from the sky; they are what keep the reference-inspired header his own.
- Don't open a page with a centred hero, big name and three buttons.
- Don't add a typeface beyond Schibsted Grotesk and the Caveat hand notes, set interface text in Caveat, or put all-caps labels above headings.
- Don't run anything but the sky band full-bleed.
Do:
- Do keep taxi yellow (#f2c230) to live, active or chosen states.
- Do use taxi-ink (#6b4d00 on paper) for any accent-colored text or icon in light theme.
- Do set dates, times, durations and counts in tabular numerals.
- Do separate section groups with the sagging Wire and list rows with 1px hairlines.
- Do make every tappable chip, tab and button a full pill, and every container 16px.
- Do keep motion to the grammar: one wire sway on load, the sliding tab indicator, the pulsing live dot, and values that snap.
- Do let a live widget disappear entirely when its data is unavailable.
Full: .impeccable/design-full.md (read a section when you need its detail)
