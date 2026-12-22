"use client"

import { useEffect, useRef, useState, type PointerEvent } from "react"

export type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 }

// More activity deepens the yellow on paper and brightens it on charcoal.
const LEVEL = [
  "bg-muted dark:bg-card",
  "bg-[#ffda69] dark:bg-[#896918]",
  "bg-[#f2b910] dark:bg-[#bc901c]",
  "bg-[#c68d00] dark:bg-primary",
  "bg-[#906500] dark:bg-[#ffe794]",
]
const fmt = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })

type Tip = { x: number; bx: number; y: number; text: string }

/** GitHub-style year grid: pops in on first view, twinkles, and shows the day's count on hover or tap. */
export function ContributionGrid({ days, total }: { days: Day[]; total: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [armed, setArmed] = useState(false)
  const [play, setPlay] = useState(false)
  const [tip, setTip] = useState<Tip | null>(null)

  // Cells stay visible until JS knows the grid is still below the fold; then they wait and pop in.
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPlay(true)
          io.disconnect()
        } else setArmed(true)
      },
      { threshold: 0.3 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // pad so the first column starts on Sunday, like GitHub's own graph
  const lead = new Date(`${days[0].date}T00:00:00Z`).getUTCDay()
  const cells: (Day | null)[] = [...Array(lead).fill(null), ...days]
  const cols = Math.ceil(cells.length / 7)
  // phones get the latest ~6 months; 53 columns at 390px turn into noise
  const firstMobileCol = cols - 26

  const show = (e: PointerEvent<HTMLDivElement>) => {
    const cell = (e.target as HTMLElement).closest<HTMLElement>("[data-date]")
    if (!cell || !ref.current) return setTip(null)
    const box = ref.current.getBoundingClientRect()
    const r = cell.getBoundingClientRect()
    const n = Number(cell.dataset.count)
    const x = r.left - box.left + r.width / 2
    setTip({
      x,
      // keep the label inside the graph; the arrow still points at the cell
      bx: Math.min(Math.max(x, 100), box.width - 100),
      y: r.top - box.top,
      text: `${n === 0 ? "No" : n} contribution${n === 1 ? "" : "s"} on ${fmt.format(new Date(`${cell.dataset.date}T00:00:00Z`))}`,
    })
  }

  return (
    <div className="relative">
      <div
        ref={ref}
        role="img"
        aria-label={`GitHub contribution graph: ${total} contributions in the last year`}
        data-armed={armed && !play}
        data-play={play}
        onPointerOver={show}
        onPointerDown={show}
        onPointerLeave={() => setTip(null)}
        className="grid grid-flow-col grid-rows-7 gap-[2px]"
      >
        {cells.map((d, i) => {
          const col = Math.floor(i / 7)
          const hide = col < firstMobileCol ? "max-sm:hidden" : ""
          if (!d) return <span key={`pad${i}`} className={hide} />
          const twinkle = d.level > 0 && (i * 7) % 11 === 0
          // pop-in sweeps left to right; on phones the hidden months don't add delay
          const delay = Math.max(0, col - firstMobileCol) * 18 + (i % 7) * 12
          return (
            <span
              key={d.date}
              data-date={d.date}
              data-count={d.count}
              className={`cell aspect-square rounded-[2px] transition-transform duration-150 hover:scale-125 ${LEVEL[d.level]} ${hide} ${twinkle ? "cell-twinkle" : ""}`}
              style={{ animationDelay: twinkle ? `${delay}ms, ${(i % 13) * 0.5}s` : `${delay}ms` }}
            />
          )
        })}
      </div>

      {tip && (
        <>
          <div
            className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full rounded-md bg-foreground px-2 py-1 text-xs whitespace-nowrap text-background tabular-nums shadow-[0_4px_12px_-4px_rgb(0_0_0/0.5)]"
            style={{ left: tip.bx, top: tip.y - 6 }}
          >
            {tip.text}
          </div>
          <div
            className="pointer-events-none absolute z-10 size-0 -translate-x-1/2 -translate-y-full border-x-4 border-t-4 border-x-transparent border-t-foreground"
            style={{ left: tip.x, top: tip.y - 2 }}
          />
        </>
      )}
    </div>
  )
}
