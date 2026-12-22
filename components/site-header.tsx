import { LinkPreview } from "@/components/link-preview"
import { Portrait } from "@/components/portrait"
import { KolkataSky } from "@/components/kolkata-sky"
import { Cloud, CloudRain, FileText, Sun } from "lucide-react"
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
  "grid size-9 place-items-center rounded-xl border border-foreground/25 bg-background text-foreground transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"

export async function SiteHeader() {
  const weather = await getWeather()
  const WeatherIcon = weather?.rain ? CloudRain : weather?.cloud ? Cloud : Sun

  return (
    <header className="relative">
      <KolkataSky rain={!!weather?.rain} cloud={!!weather?.cloud} />

      <div className="absolute top-3 right-3 z-10 flex gap-2 sm:top-4 sm:right-5">
        <a href={DATA.resumeUrl} target="_blank" rel="noopener noreferrer" aria-label="Open resume (PDF)" title="Resume" className={controlClass}>
          <FileText className="size-4" aria-hidden />
        </a>
        <ThemeToggle className={controlClass} />
      </div>

      <div className="relative mx-auto max-w-2xl px-5">
        <div className="flex h-[60px] items-center gap-2 pr-20 text-xs min-[360px]:gap-3 min-[360px]:text-[13px] font-medium tabular-nums sm:h-[68px] sm:gap-4">
          <span className="inline-flex items-center gap-2">
            <span className="live-dot size-2 rounded-full bg-primary" aria-hidden />
            Kolkata
          </span>
          <LiveClock />
          {weather && (
            <span className="inline-flex items-center gap-1.5 border-l border-current/30 pl-2 min-[360px]:pl-3 sm:pl-4" title={weather.label}>
              <WeatherIcon className="size-4" aria-hidden />
              {weather.temp}°C<span className="max-sm:sr-only"> {weather.label}</span>
            </span>
          )}
        </div>

        <div className="flex items-start gap-4 pt-[104px] sm:pt-24">
          <Portrait />
          <div className="min-w-0 pt-2">
            <div className="flex flex-wrap items-baseline gap-x-2.5">
              <h1 className="text-xl min-[390px]:text-2xl font-semibold tracking-[-0.025em]">{DATA.name}</h1>
              <LinkPreview
                href={DATA.contact.social.GitHub.url}
                className="text-sm text-muted-foreground transition-colors hover:text-taxi-ink"
              >
                @{DATA.handle}
              </LinkPreview>
            </div>
            <p className="mt-0.5 text-sm text-pretty text-muted-foreground sm:text-[15px]">{DATA.headline}</p>
          </div>
        </div>

        <TabNav items={DATA.navbar} />
      </div>
    </header>
  )
}
