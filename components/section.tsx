import type React from "react"

/** Only the lettering tilts. The arrow tip stays fixed to its target. */
export function HandNote({
  target,
  children,
}: {
  target: "clock" | "heading" | "chips" | "graph" | "portrait" | "demo" | "experience"
  children: React.ReactNode
}) {
  return (
    <span className="hand-note" data-target={target} aria-hidden>
      <svg width="56" height="32" viewBox="0 0 56 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M53 5C38 2 21 7 5 25M7 13Q5 19 4 26Q11 26 17 23" />
      </svg>
      <span>{children}</span>
    </span>
  )
}

export function SectionHeading({ title, aside, pointTo = "heading" }: {
  title: string
  aside?: string
  pointTo?: "heading" | "chips"
}) {
  return (
    <div className="relative flex items-center gap-2">
      <h2 className="text-lg font-semibold tracking-[-0.02em]">{title}</h2>
      {aside && <HandNote target={pointTo}>{aside}</HandNote>}
    </div>
  )
}

export function Section({
  title,
  note,
  aside,
  pointTo,
  id,
  children,
}: {
  title: string
  aside?: string
  pointTo?: "heading" | "chips"
  note?: string
  id?: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className="relative mt-10 scroll-mt-8 first:mt-6">
      <SectionHeading title={title} aside={aside} pointTo={pointTo} />
      {note && <p className="mt-1.5 leading-relaxed text-muted-foreground">{note}</p>}
      <div className={note ? "mt-5" : "mt-2"}>{children}</div>
    </section>
  )
}

/** A short sagging hairline: the tram wire, used as the page's divider. */
export function Wire() {
  return (
    <svg className="mx-auto mt-8 -mb-5 block h-3 w-28 text-muted-foreground/30" viewBox="0 0 112 12" fill="none" aria-hidden>
      <circle cx="2" cy="2" r="1.5" fill="currentColor" />
      <circle cx="110" cy="2" r="1.5" fill="currentColor" />
      <path d="M2 2 Q56 13 110 2" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
    </svg>
  )
}

export const chipClass =
  "inline-flex min-h-8 items-center gap-1.5 rounded-full bg-card px-2 py-1 text-sm sm:text-base font-medium text-foreground transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"

export const linkClass =
  "font-medium text-foreground underline decoration-muted-foreground/45 decoration-1 underline-offset-[3px] transition-colors hover:decoration-taxi-ink"
