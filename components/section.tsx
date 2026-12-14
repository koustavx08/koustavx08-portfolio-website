import type React from "react"

export function Section({
  title,
  note,
  id,
  children,
}: {
  title: string
  note?: string
  id?: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className="mt-12 scroll-mt-8 first:mt-10">
      <h2 className="text-lg font-semibold tracking-[-0.02em]">{title}</h2>
      {note && <p className="mt-0.5 text-sm text-muted-foreground">{note}</p>}
      <div className="mt-4">{children}</div>
    </section>
  )
}

/** A short sagging hairline: the tram wire, used as the page's divider. */
export function Wire() {
  return (
    <svg className="mx-auto mt-12 block h-3 w-28 text-muted-foreground/40" viewBox="0 0 112 12" fill="none" aria-hidden>
      <path d="M1 2 Q56 13 111 2" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
    </svg>
  )
}

export const chipClass =
  "inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-sm text-foreground transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"

export const linkClass =
  "font-medium text-foreground underline decoration-border decoration-1 underline-offset-[3px] transition-colors hover:decoration-taxi-ink"
