import { GitMerge, GitPullRequest, Star } from "lucide-react"
import { Section, Wire } from "@/components/section"
import { LinkPreview } from "@/components/link-preview"
import { DATA } from "@/data/resume"

// Any repo you don't own with at least one star counts as open source; your own repos and
// zero-star repos never show. Refreshes every 15 min, so a new PR appears on its own.
// ponytail: unauthenticated GitHub API (60 req/h per IP, shared on Vercel). Set GITHUB_TOKEN
// (read-only, no scopes needed) in Vercel if the section ever goes missing.
const MIN_STARS = 1
// repos that pass the star check but shouldn't show
const HIDDEN = new Set([
  "vedanthk-engr/promptwaves-submissions",
  "Subham19181/Legiwise.ai",
  "ritaban06/online-event-collab-platform",
  "ritaban06/mini-js-games-hub",
])

type PR = { title: string; url: string; number: number; merged: boolean; date: string }
type Repo = { name: string; url: string; stars: number; prs: PR[] }

async function gh<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`https://api.github.com/${path}`, {
      headers: {
        Accept: "application/vnd.github+json",
        ...(process.env.GITHUB_TOKEN && { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }),
      },
      next: { revalidate: 900 },
    })
    return res.ok ? ((await res.json()) as T) : null
  } catch {
    return null
  }
}

type SearchItem = {
  title: string
  html_url: string
  number: number
  state: "open" | "closed"
  created_at: string
  repository_url: string
  pull_request: { merged_at: string | null }
}

async function getContributions(): Promise<Repo[]> {
  const q = encodeURIComponent(`is:pr author:${DATA.handle} -user:${DATA.handle}`)
  const search = await gh<{ items: SearchItem[] }>(`search/issues?q=${q}&per_page=100&sort=created`)
  if (!search) return []

  // merged or still open; closed-without-merge PRs are left out
  const prs = search.items.filter((i) => i.state === "open" || i.pull_request.merged_at)
  const byRepo = new Map<string, PR[]>()
  for (const i of prs) {
    const name = i.repository_url.replace("https://api.github.com/repos/", "")
    if (HIDDEN.has(name)) continue
    const list = byRepo.get(name) ?? []
    list.push({
      title: i.title,
      url: i.html_url,
      number: i.number,
      merged: !!i.pull_request.merged_at,
      date: i.pull_request.merged_at ?? i.created_at,
    })
    byRepo.set(name, list)
  }

  const repos = await Promise.all(
    [...byRepo].map(async ([name, list]) => {
      const repo = await gh<{ stargazers_count: number; html_url: string }>(`repos/${name}`)
      return repo && { name, url: repo.html_url, stars: repo.stargazers_count, prs: list }
    }),
  )
  return repos.filter((r): r is Repo => !!r && r.stars >= MIN_STARS).sort((a, b) => b.stars - a.stars)
}

const compact = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 })
const day = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" })

export async function OssContributions() {
  const repos = await getContributions()
  if (repos.length === 0) return null

  const all = repos.flatMap((r) => r.prs)
  const merged = all.filter((p) => p.merged).length
  const open = all.length - merged

  return (
    <>
      <Wire />
      <Section
        id="open-source"
        title="Open source"
        aside="one pr at a time :)"
        note={`${merged} merged · ${open} open across ${repos.length} projects i don't maintain. live from github :)`}
      >
        <ul className="space-y-6">
          {repos.map((repo) => (
            <li key={repo.name}>
              <div className="flex items-baseline justify-between gap-3">
                <LinkPreview href={repo.url} className="min-w-0 truncate font-medium hover:text-taxi-ink">
                  {repo.name}
                </LinkPreview>
                <span className="inline-flex shrink-0 items-center gap-1 text-[13px] text-muted-foreground tabular-nums">
                  <Star className="size-3.5" aria-hidden />
                  {compact.format(repo.stars)}
                </span>
              </div>
              <ul className="mt-2 divide-y divide-border border-y border-border">
                {repo.prs.map((pr) => (
                  <li key={pr.url}>
                    <LinkPreview
                      href={pr.url}
                      preview={{ title: pr.title, detail: `${repo.name} #${pr.number} · ${pr.merged ? "merged" : "open"}` }}
                      className="group flex items-start gap-3 py-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    >
                      {pr.merged ? (
                        <GitMerge className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-label="Merged" />
                      ) : (
                        <GitPullRequest className="mt-0.5 size-4 shrink-0 text-taxi-ink" aria-label="Open" />
                      )}
                      <span className="min-w-0 flex-1 text-[15px] leading-snug group-hover:text-taxi-ink">{pr.title}</span>
                      <span className="shrink-0 text-right text-[13px] text-muted-foreground tabular-nums">
                        <span className={pr.merged ? "" : "text-taxi-ink"}>{pr.merged ? "merged" : "open"}</span>
                        <span className="hidden sm:inline"> · {day.format(new Date(pr.date))}</span>
                        <span className="block">#{pr.number}</span>
                      </span>
                    </LinkPreview>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Section>
    </>
  )
}
