import { LinkPreview } from "@/components/link-preview"
import { HandNote, Section } from "@/components/section"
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

// The calendar exactly as github.com shows it on the profile (same total, same days, private
// contributions included when the profile shows them). The GraphQL API buckets some days by UTC,
// so its total drifts a few contributions from the profile.
// ponytail: parses GitHub's public calendar HTML; if GitHub changes the markup this returns null
// and the GraphQL and scraper fallbacks take over.
async function fromProfile(): Promise<{ total: number; days: Day[] } | null> {
  const res = await fetch(`https://github.com/users/${DATA.handle}/contributions`, {
    headers: { "User-Agent": "Mozilla/5.0 (portfolio contribution graph)" },
    next: { revalidate: 900 },
  })
  if (!res.ok) return null
  const html = await res.text()
  const total = Number(html.match(/([\d,]+)\s*contributions?\s*in the last year/)?.[1].replace(/,/g, ""))
  const counts = new Map<string, number>()
  for (const [, id, text] of html.matchAll(/<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
    counts.set(id, Number(text.match(/^\s*(\d+)/)?.[1] ?? 0))
  }
  const days: Day[] = []
  for (const [cell] of html.matchAll(/<td[^>]*data-date="[^"]+"[^>]*>/g)) {
    const date = cell.match(/data-date="([^"]+)"/)![1]
    const id = cell.match(/id="([^"]+)"/)?.[1] ?? ""
    const level = Number(cell.match(/data-level="(\d)"/)?.[1] ?? 0) as Day["level"]
    days.push({ date, count: counts.get(id) ?? 0, level })
  }
  if (!total || days.length < 300) return null
  return { total, days: days.sort((x, y) => x.date.localeCompare(y.date)) }
}

// GitHub's GraphQL calendar (private contributions included; totals can drift a few from the profile).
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
    return (await fromProfile()) || (token && (await fromGitHub(token))) || (await fromScraper())
  } catch {
    return null
  }
}

export async function GithubGraph() {
  const data = await getContributions()
  if (!data || data.days.length === 0) return null

  return (
    <Section title="GitHub activity">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-sm">
        <LinkPreview
          href={DATA.contact.social.GitHub.url}
          className="inline-flex items-center gap-1.5 font-medium hover:text-taxi-ink"
        >
          <Github className="size-4" aria-hidden />@{DATA.handle}
        </LinkPreview>
        <span className="text-muted-foreground tabular-nums">
          {data.total.toLocaleString("en-US")} contributions in the last year
        </span>
      </div>
      <div className="relative">
        <ContributionGrid days={data.days} total={data.total} />
        <HandNote target="graph">a day per square</HandNote>
      </div>
      <p className="mt-2 flex items-center gap-2 text-[13px] font-medium">
        <span className="live-dot size-1.5 rounded-full bg-primary" aria-hidden /> Live from GitHub
      </p>
    </Section>
  )
}
