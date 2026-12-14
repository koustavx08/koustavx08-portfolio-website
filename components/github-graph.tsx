import { Github } from "lucide-react"
import { DATA } from "@/data/resume"

type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 }

const LEVEL = ["bg-border", "bg-primary/30", "bg-primary/55", "bg-primary/80", "bg-primary"]

async function getContributions(): Promise<{ total: number; days: Day[] } | null> {
  try {
    const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${DATA.handle}?y=last`, {
      next: { revalidate: 3600 },
    })
    if (!res.ok) return null
    const data = await res.json()
    return { total: data.total.lastYear, days: data.contributions }
  } catch {
    return null
  }
}

export async function GithubGraph() {
  const data = await getContributions()
  if (!data || data.days.length === 0) return null

  // pad so the first column starts on Sunday, like GitHub's own graph
  const lead = new Date(`${data.days[0].date}T00:00:00Z`).getUTCDay()
  const cells: (Day | null)[] = [...Array(lead).fill(null), ...data.days]
  // phones get the latest ~6 months; 53 columns at 390px turn into noise
  const firstMobileCol = Math.ceil(cells.length / 7) - 26
  const mobile = (i: number) => (Math.floor(i / 7) < firstMobileCol ? "max-sm:hidden" : "")

  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3 text-sm">
        <a
          href={DATA.contact.social.GitHub.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-medium hover:text-taxi-ink"
        >
          <Github className="size-4" aria-hidden />@{DATA.handle}
        </a>
        <span className="text-muted-foreground tabular-nums">
          {data.total.toLocaleString("en-IN")} contributions in the last year
        </span>
      </div>
      <div
        role="img"
        aria-label={`GitHub contribution graph: ${data.total} contributions in the last year`}
        className="grid grid-flow-col grid-rows-7 gap-[2px] sm:gap-[3px]"
      >
        {cells.map((d, i) =>
          d ? (
            <span
              key={d.date}
              title={`${d.count} on ${d.date}`}
              className={`aspect-square rounded-[2px] ${LEVEL[d.level]} ${mobile(i)}`}
            />
          ) : (
            <span key={`pad${i}`} className={mobile(i)} />
          ),
        )}
      </div>
    </div>
  )
}
