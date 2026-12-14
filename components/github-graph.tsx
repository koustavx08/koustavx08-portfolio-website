import { Github } from "lucide-react"
import { ContributionGrid, type Day } from "@/components/contribution-grid"
import { DATA } from "@/data/resume"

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
      <ContributionGrid days={data.days} total={data.total} />
    </div>
  )
}
