import Image from "next/image"
import { Download, FileText, Mail } from "lucide-react"
import { LiveClock } from "@/components/live-clock"
import { ThemeToggle } from "@/components/theme-toggle"
import { TabNav } from "@/components/tab-nav"
import { DATA } from "@/data/resume"

type Phase = "night" | "dawn" | "day" | "dusk"

// Kolkata sky by hour, top → horizon. The header always shows the real sky over the city.
const SKIES: Record<Phase, { stops: [string, string, string]; wire: string; wireOpacity: number; ink: string; chip: string }> = {
  night: { stops: ["#0b0e1c", "#141a30", "#232842"], wire: "#9a9284", wireOpacity: 0.4, ink: "#ece6da", chip: "rgb(255 255 255 / 0.08)" },
  dawn: { stops: ["#1f2547", "#5d4a6b", "#c98f6e"], wire: "#0e0d12", wireOpacity: 0.85, ink: "#ece6da", chip: "rgb(255 255 255 / 0.1)" },
  day: { stops: ["#8fa6b8", "#c2c6c0", "#e3cf9f"], wire: "#0e0d12", wireOpacity: 0.8, ink: "#1c1a17", chip: "rgb(255 255 255 / 0.4)" },
  dusk: { stops: ["#1b1f3a", "#4a3552", "#b0614e"], wire: "#0e0d12", wireOpacity: 0.85, ink: "#ece6da", chip: "rgb(255 255 255 / 0.1)" },
}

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

function kolkataHour(): number {
  return Number(new Intl.DateTimeFormat("en-GB", { hour: "numeric", hourCycle: "h23", timeZone: "Asia/Kolkata" }).format(new Date()))
}

function phaseFor(hour: number): Phase {
  if (hour >= 20 || hour < 5) return "night"
  if (hour < 7) return "dawn"
  if (hour < 16) return "day"
  return "dusk"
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

// Rooftop line of old north-Kolkata houses: flat roofs, water tanks, the odd parapet.
// Deterministic so server and client agree.
const ROOFS = (() => {
  const parts: string[] = []
  let x = -20
  let i = 0
  while (x < 1460) {
    const w = 46 + ((i * 37) % 70)
    const top = 150 + ((i * 29) % 26)
    parts.push(`M${x} 200 V${top} H${x + w} V200 Z`)
    if (i % 3 === 0) parts.push(`M${x + 10} ${top} v-9 h16 v9 Z`) // water tank
    if (i % 4 === 1) parts.push(`M${x + w - 6} ${top} v-22 h2 v22 Z`) // antenna pole
    x += w
    i++
  }
  return parts.join(" ")
})()

// Deterministic rain streaks, so server and client agree.
const RAIN = Array.from({ length: 70 }, (_, i) => ({ x: (i * 137) % 1440, y: (i * 53) % 220, len: 14 + (i % 4) * 4 }))

export async function SiteHeader() {
  const weather = await getWeather()
  const phase = phaseFor(kolkataHour())
  const sky = SKIES[phase]

  return (
    <header className="relative">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[180px] overflow-hidden" aria-hidden>
        <div
          className="absolute inset-0"
          style={{ background: `linear-gradient(to bottom, ${sky.stops[0]}, ${sky.stops[1]} 55%, ${sky.stops[2]})` }}
        />
        {weather?.cloud && <div className="absolute inset-0 bg-[#6b6a70] opacity-25 mix-blend-multiply" />}

        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1440 200" preserveAspectRatio="xMidYMax slice">
          {weather?.rain && (
            <g className="rain" stroke="#dfe6ee" strokeOpacity="0.28" strokeWidth="1">
              {RAIN.map((r, i) => (
                <line key={i} x1={r.x} y1={r.y - 220} x2={r.x - 4} y2={r.y - 220 + r.len} />
              ))}
              {RAIN.map((r, i) => (
                <line key={`b${i}`} x1={r.x} y1={r.y} x2={r.x - 4} y2={r.y + r.len} />
              ))}
            </g>
          )}
          <g className="wire-sway" fill="none" stroke={sky.wire} strokeOpacity={sky.wireOpacity} strokeLinecap="round">
            {/* feeder wires */}
            <path d="M -20 62 Q 520 92 1080 66 T 1460 74" strokeWidth="0.8" />
            <path d="M -20 74 Q 400 98 900 80 T 1460 68" strokeWidth="0.7" />
            {/* the tram's contact wire pair, with droppers between */}
            <path d="M -20 82 Q 720 124 1460 82" strokeWidth="2.6" />
            <path d="M -20 94 Q 720 136 1460 94" strokeWidth="1.8" />
            {[0.1, 0.22, 0.34, 0.46, 0.58, 0.7, 0.82, 0.94].map((t) => {
              const x = (1 - t) ** 2 * -20 + 2 * t * (1 - t) * 720 + t ** 2 * 1460
              const y = 82 * (1 - t) ** 2 + 2 * t * (1 - t) * 124 + 82 * t ** 2
              return <line key={t} x1={x} y1={y} x2={x} y2={y + 12} strokeWidth="0.9" />
            })}
            {/* span wires out to poles past the edges */}
            <path d="M 1200 52 L 1290 132" strokeWidth="1" />
            <path d="M 150 52 L 70 134" strokeWidth="1" />
          </g>
          {/* trolley contact point: the one live thing in the sky, a crisp spark */}
          <g className="live-dot" stroke="#f2c230" strokeWidth="1.4" strokeLinecap="round">
            <circle cx="868" cy="102.2" r="2.6" fill="#f2c230" stroke="none" />
            <path d="M868 94.5v-4M868 110v4M860.3 102.2h-4M875.7 102.2h4M862.6 96.8l-2.6-2.6M873.4 96.8l2.6-2.6" />
          </g>
          <path d={ROOFS} className="fill-[#26231f] dark:fill-background" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-2xl px-5">
        <div className="flex items-center justify-between gap-3 pt-4 text-[13px]" style={{ color: sky.ink }}>
          <p className="flex flex-wrap items-center gap-x-2 tabular-nums">
            <span className="inline-flex items-center gap-1.5">
              <span className="live-dot size-1.5 rounded-full bg-[#f2c230]" aria-hidden />
              Kolkata
            </span>
            {weather && (
              <>
                <span aria-hidden className="opacity-50">·</span>
                <span>
                  {weather.temp}°C, {weather.label}
                </span>
              </>
            )}
            <span aria-hidden className="opacity-50">·</span>
            <LiveClock />
          </p>
          <div className="flex items-center gap-1.5">
            <a
              href={DATA.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open resume (PDF)"
              title="Resume"
              className="grid size-8 place-items-center rounded-lg transition-colors hover:brightness-125 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              style={{ background: sky.chip }}
            >
              <FileText className="size-4" aria-hidden />
            </a>
            <ThemeToggle style={{ background: sky.chip }} />
          </div>
        </div>

        <Image
          src={DATA.avatarUrl}
          alt={DATA.name}
          width={72}
          height={72}
          priority
          className="mt-[96px] size-[72px] rounded-full border-4 border-background bg-card object-cover [image-rendering:pixelated]"
        />
        <h1 className="mt-3 text-2xl font-semibold tracking-[-0.025em]">{DATA.name}</h1>
        <p className="mt-0.5 text-[15px] text-muted-foreground">
          <span className="text-foreground">@{DATA.handle}</span> · {DATA.headline}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <a
            href={`mailto:${DATA.contact.email}`}
            data-primary-action
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3.5 py-1.5 text-sm font-semibold text-primary-foreground transition hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <Mail className="size-3.5" aria-hidden />
            Email me
          </a>
          <a
            href={DATA.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-border px-3.5 py-1.5 text-sm font-medium transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <Download className="size-3.5" aria-hidden />
            Resume
          </a>
        </div>

        <TabNav items={DATA.navbar} />
      </div>
    </header>
  )
}
