import Image from "next/image"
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

type Phase = "night" | "dawn" | "day" | "dusk"

// Kolkata sky by hour, top to horizon. The header shows the real sky over the city right now.
const SKIES: Record<Phase, { stops: [string, string, string]; wire: string; wireOpacity: number; ink: string }> = {
  night: { stops: ["#0b0e1c", "#141a30", "#232842"], wire: "#9a9284", wireOpacity: 0.4, ink: "#ece6da" },
  dawn: { stops: ["#1f2547", "#5d4a6b", "#c98f6e"], wire: "#0e0d12", wireOpacity: 0.85, ink: "#ece6da" },
  day: { stops: ["#8fa6b8", "#c2c6c0", "#e3cf9f"], wire: "#0e0d12", wireOpacity: 0.8, ink: "#1c1a17" },
  dusk: { stops: ["#1b1f3a", "#4a3552", "#b0614e"], wire: "#0e0d12", wireOpacity: 0.85, ink: "#ece6da" },
}

function kolkataPhase(): Phase {
  const h = Number(new Intl.DateTimeFormat("en-GB", { hour: "numeric", hourCycle: "h23", timeZone: "Asia/Kolkata" }).format(new Date()))
  if (h >= 20 || h < 5) return "night"
  if (h < 7) return "dawn"
  if (h < 16) return "day"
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

// Deterministic so server and client agree.
const RAIN = Array.from({ length: 70 }, (_, i) => ({ x: (i * 137) % 1440, y: (i * 53) % 260, len: 14 + (i % 4) * 4 }))

// Old north-Kolkata rooftops: flat roofs, water tanks, antenna poles. Drawn in the page colour, so the
// city rises out of the ground and the sky fades down into it.
const ROOFS = (() => {
  const parts: string[] = []
  let x = -20
  let i = 0
  while (x < 1460) {
    const w = 46 + ((i * 37) % 70)
    const top = 190 + ((i * 29) % 14)
    parts.push(`M${x} 212 V${top} H${x + w} V212 Z`)
    if (i % 3 === 0) parts.push(`M${x + 10} ${top} v-8 h14 v8 Z`)
    if (i % 4 === 1) parts.push(`M${x + w - 6} ${top} v-16 h2 v16 Z`)
    x += w
    i++
  }
  return parts.join(" ")
})()

/** Sky over Kolkata at the current hour, strung with tram catenary, fading through the rooftops into the page. */
function Sky({ phase, rain, cloud }: { phase: Phase; rain: boolean; cloud: boolean }) {
  const sky = SKIES[phase]
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 h-[212px] overflow-hidden" aria-hidden>
      <div
        className="absolute inset-0"
        style={{ background: `linear-gradient(to bottom, ${sky.stops[0]}, ${sky.stops[1]} 45%, ${sky.stops[2]} 80%)` }}
      />
      {cloud && <div className="absolute inset-0 bg-[#6b6a70] opacity-25 mix-blend-multiply" />}

      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1440 212" preserveAspectRatio="xMidYMin slice">
        {rain && (
          <g className="rain" stroke="#dfe6ee" strokeOpacity="0.28" strokeWidth="1">
            {RAIN.map((r, i) => (
              <line key={i} x1={r.x} y1={r.y - 260} x2={r.x - 4} y2={r.y - 260 + r.len} />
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
        <path d={ROOFS} className="fill-background" />
      </svg>

      {/* soft landing into the page */}
      <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-b from-transparent to-background" />
    </div>
  )
}

const controlClass =
  "grid size-8 place-items-center rounded-lg bg-foreground/85 text-background shadow-[0_2px_8px_-2px_rgb(0_0_0/0.4)] transition hover:bg-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"

export async function SiteHeader() {
  const weather = await getWeather()
  const phase = kolkataPhase()

  return (
    <header className="relative">
      <Sky phase={phase} rain={!!weather?.rain} cloud={!!weather?.cloud} />

      <div className="absolute top-3 right-3 z-10 flex gap-2 sm:top-4 sm:right-5">
        <a href={DATA.resumeUrl} target="_blank" rel="noopener noreferrer" aria-label="Open resume (PDF)" title="Resume" className={controlClass}>
          <FileText className="size-4" aria-hidden />
        </a>
        <ThemeToggle className={controlClass} />
      </div>

      <div className="relative mx-auto max-w-2xl px-5">
        <p className="flex min-h-8 flex-wrap items-center gap-x-2 pt-3 pr-24 text-[13px] tabular-nums sm:pt-4 sm:pr-0" style={{ color: SKIES[phase].ink }}>
          <span className="inline-flex items-center gap-1.5">
            <span className="live-dot size-1.5 rounded-full bg-primary" aria-hidden />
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

        <div className="mt-[88px] flex items-center gap-4 sm:mt-[96px]">
          <Image
            src={DATA.avatarUrl}
            alt={DATA.name}
            width={64}
            height={64}
            priority
            className="size-16 shrink-0 rounded-full bg-card object-cover ring-2 ring-background [image-rendering:pixelated]"
          />
          {/* sits on the sky, so it takes the sky's ink rather than the page's */}
          <div className="min-w-0" style={{ color: SKIES[phase].ink }}>
            <h1 className="text-xl font-semibold tracking-[-0.02em]">{DATA.name}</h1>
            <p className="text-sm">
              <span className="font-medium">@{DATA.handle}</span> <span className="opacity-75">· {DATA.headline}</span>
            </p>
          </div>
        </div>

        <TabNav items={DATA.navbar} />
      </div>
    </header>
  )
}
