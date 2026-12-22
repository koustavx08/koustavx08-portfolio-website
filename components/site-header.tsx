import { LinkPreview } from "@/components/link-preview"
import { HandNote } from "@/components/section"
import { Portrait } from "@/components/portrait"
import { KolkataSky } from "@/components/kolkata-sky"
import { FileText } from "lucide-react"
import { LiveClock } from "@/components/live-clock"
import { ThemeToggle } from "@/components/theme-toggle"
import { TabNav } from "@/components/tab-nav"
import { DATA } from "@/data/resume"

// WMO weather codes → short words (https://open-meteo.com/en/docs)
function describe(code: number): { label: string; rain: boolean; cloud: boolean } {
  if (code === 0) return { label: "clear", rain: false, cloud: false }
  if (code <= 2) return { label: "partly cloudy", rain: false, cloud: true }
  if (code === 3) return { label: "overcast", rain: false, cloud: true }
  if (code === 45 || code === 48) return { label: "hazy", rain: false, cloud: true }
  if (code >= 95) return { label: "thunderstorm", rain: true, cloud: true }
  if (code >= 51) return { label: "rain", rain: true, cloud: true }
  return { label: "cloudy", rain: false, cloud: true }
}

async function getWeather() {
  try {
    const res = await fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=22.57&longitude=88.36&current=temperature_2m,weather_code&timezone=Asia%2FKolkata",
      { next: { revalidate: 900 } },
    )
    if (!res.ok) return null
    const { current } = await res.json()
    return { temp: Math.round(current.temperature_2m as number), ...describe(current.weather_code as number) }
  } catch {
    return null
  }
}

const controlClass =
  "grid size-8 place-items-center rounded-md border border-background/40 bg-foreground/90 text-background transition-colors hover:bg-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"

export async function SiteHeader() {
  const weather = await getWeather()

  return (
    <header className="relative">
      <KolkataSky rain={!!weather?.rain} cloud={!!weather?.cloud} />

      <div className="absolute right-4 top-4 z-10 flex gap-2 lg:fixed">
        <a href={DATA.resumeUrl} target="_blank" rel="noopener noreferrer" aria-label="Open resume (PDF)" title="Resume" className={controlClass}>
          <FileText className="size-4" aria-hidden />
        </a>
        <ThemeToggle className={controlClass} />
      </div>

      <div className="portfolio-column relative">
        <div className="flex h-16 items-center gap-1.5 pr-20 text-xs tabular-nums min-[360px]:text-[13px] sm:gap-2 sm:text-sm">
          <span>Kolkata</span>
          {weather && (
            <>
              <span aria-hidden>·</span>
              <span title={weather.label}>
                {weather.temp}°C<span className="max-sm:sr-only">, {weather.label}</span>
              </span>
            </>
          )}
          <span aria-hidden>·</span>
          <LiveClock />
          <HandNote target="clock">my local time</HandNote>
        </div>

        <div className="flex flex-col items-start gap-3 pt-10 sm:flex-row sm:items-end sm:gap-4 sm:pt-12">
          <div className="relative flex shrink-0 items-center gap-3">
            <Portrait />
            <HandNote target="portrait">hey, that’s me :)</HandNote>
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline gap-x-2.5">
              <h1 className="text-xl font-medium tracking-tight">{DATA.name}</h1>
              <LinkPreview
                href={DATA.contact.social.GitHub.url}
                className="text-sm text-foreground/75 transition-colors hover:underline"
              >
                @{DATA.handle}
              </LinkPreview>
            </div>
            <p className="text-[15px] leading-6 text-pretty text-foreground/85 sm:text-base">{DATA.headline}</p>
          </div>
        </div>

        <TabNav items={DATA.navbar} />
      </div>
    </header>
  )
}
