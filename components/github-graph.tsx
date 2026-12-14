import { Github } from "lucide-react"
import { ContributionGrid, type Day } from "@/components/contribution-grid"
import { DATA } from "@/data/resume"

const LEVELS: Record<string, Day["level"]> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
}

// GitHub's own calendar (same numbers as the profile, private contributions included).
// Needs GITHUB_TOKEN; without it, falls back to the public scraper, which lags behind.
async function fromGitHub(token: string): Promise<{ total: number; days: Day[] } | null> {
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      query: `{ user(login: "${DATA.handle}") { contributionsCollection { contributionCalendar {
        totalContributions weeks { contributionDays { date contributionCount contributionLevel } } } } } }`,
    }),
    cache: "force-cache",
    next: { revalidate: 900 },
  })
  if (!res.ok) return null
  const cal = (await res.json())?.data?.user?.contributionsCollection?.contributionCalendar
  if (!cal) return null
  const days: Day[] = cal.weeks.flatMap((w: { contributionDays: { date: string; contributionCount: number; contributionLevel: string }[] }) =>
    w.contributionDays.map((d) => ({ date: d.date, count: d.contributionCount, level: LEVELS[d.contributionLevel] ?? 0 })),
  )
  return { total: cal.totalContributions, days }
}

async function fromScraper(): Promise<{ total: number; days: Day[] } | null> {
  const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${DATA.handle}?y=last`, {
    next: { revalidate: 900 },
  })
  if (!res.ok) return null
  const data = await res.json()
  return { total: data.total.lastYear, days: data.contributions }
}

async function getContributions(): Promise<{ total: number; days: Day[] } | null> {
  try {
    const token = process.env.GITHUB_TOKEN
    return (token && (await fromGitHub(token))) || (await fromScraper())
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
