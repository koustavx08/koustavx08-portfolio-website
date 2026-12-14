import Image from "next/image"
import { FileText } from "lucide-react"
import { LiveClock } from "@/components/live-clock"
import { ThemeToggle } from "@/components/theme-toggle"
import { TabNav } from "@/components/tab-nav"
import { DATA } from "@/data/resume"

// WMO weather codes → short words (https://open-meteo.com/en/docs)
function describe(code: number): { label: string; rain: boolean } {
  if (code === 0) return { label: "clear", rain: false }
  if (code <= 2) return { label: "partly cloudy", rain: false }
  if (code === 3) return { label: "overcast", rain: false }
  if (code === 45 || code === 48) return { label: "hazy", rain: false }
  if (code >= 95) return { label: "thunderstorm", rain: true }
  if (code >= 51) return { label: "rain", rain: true }
  return { label: "cloudy", rain: false }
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

// Everything below is deterministic so server and client agree.
const STARS = Array.from({ length: 90 }, (_, i) => ({
  x: (i * 157 + 31) % 1440,
  y: (i * 71 + 13) % 190,
  r: i % 9 === 0 ? 1.4 : i % 3 === 0 ? 1 : 0.7,
  o: 0.25 + ((i * 37) % 60) / 100,
  twinkle: i % 7 === 0,
}))

const RAIN = Array.from({ length: 70 }, (_, i) => ({ x: (i * 137) % 1440, y: (i * 53) % 260, len: 14 + (i % 4) * 4 }))

// Old north-Kolkata rooftops: flat roofs, water tanks, antenna poles. Drawn in the page colour, so the
// city rises out of the ground and the sky fades down into it.
const ROOFS = (() => {
  const parts: string[] = []
  let x = -20
  let i = 0
  while (x < 1460) {
    const w = 46 + ((i * 37) % 70)
    const top = 214 + ((i * 29) % 22)
    parts.push(`M${x} 260 V${top} H${x + w} V260 Z`)
    if (i % 3 === 0) parts.push(`M${x + 10} ${top} v-8 h14 v8 Z`)
    if (i % 4 === 1) parts.push(`M${x + w - 6} ${top} v-18 h2 v18 Z`)
    x += w
    i++
  }
  return parts.join(" ")
})()

// Tram catenary sagging across the sky.
function Wires({ className }: { className: string }) {
  return (
    <g className={`wire-sway ${className}`} fill="none" stroke="currentColor" strokeLinecap="round">
      <path d="M -20 86 Q 520 112 1080 90 T 1460 98" strokeWidth="0.7" />
      <path d="M -20 104 Q 720 146 1460 104" strokeWidth="1.8" />
      <path d="M -20 114 Q 720 156 1460 114" strokeWidth="1.2" />
      {[0.1, 0.22, 0.34, 0.46, 0.58, 0.7, 0.82, 0.94].map((t) => {
        const x = (1 - t) ** 2 * -20 + 2 * t * (1 - t) * 720 + t ** 2 * 1460
        const y = 104 * (1 - t) ** 2 + 2 * t * (1 - t) * 146 + 104 * t ** 2
        return <line key={t} x1={x} y1={y} x2={x} y2={y + 10} strokeWidth="0.7" />
      })}
      <path d="M 1210 70 L 1300 160" strokeWidth="0.8" />
      <path d="M 140 70 L 60 160" strokeWidth="0.8" />
    </g>
  )
}

/** Sky over Kolkata: night with moon and stars in the dark theme, hazy day with sun in the light theme. */
function Sky({ rain }: { rain: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 h-[260px] overflow-hidden" aria-hidden>
      {/* night */}
      <div className="absolute inset-0 hidden bg-[linear-gradient(to_bottom,#070b1d,#0d1430_45%,#161a2e_75%,#161412)] dark:block" />
      {/* day */}
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#7ea3c8,#a9c3da_45%,#d4dde2_75%,#e9e8e3)] dark:hidden" />

      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1440 260" preserveAspectRatio="xMidYMin slice">
        <defs>
          <radialGradient id="moon-glow">
            <stop offset="0" stopColor="#c9d4ff" stopOpacity="0.35" />
            <stop offset="1" stopColor="#c9d4ff" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="sun-glow">
            <stop offset="0" stopColor="#fff4d6" stopOpacity="0.9" />
            <stop offset="0.35" stopColor="#ffe9b0" stopOpacity="0.35" />
            <stop offset="1" stopColor="#ffe9b0" stopOpacity="0" />
          </radialGradient>
          <mask id="crescent">
            <rect width="1440" height="260" fill="white" />
            <circle cx="792" cy="38" r="17" fill="black" />
          </mask>
        </defs>

        {/* night: stars, crescent moon, lit wires */}
        <g className="hidden dark:inline">
          {STARS.map((s, i) => (
            <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#fff" opacity={s.o} className={s.twinkle ? "live-dot" : undefined} style={s.twinkle ? { animationDelay: `${(i % 5) * 0.6}s` } : undefined} />
          ))}
          <circle cx="780" cy="46" r="90" fill="url(#moon-glow)" />
          <circle cx="780" cy="46" r="19" fill="#f4f1e6" mask="url(#crescent)" />
          <Wires className="text-[#c8c3d8] opacity-30" />
        </g>

        {/* day: sun haze, silhouetted wires */}
        <g className="dark:hidden">
          <circle cx="1040" cy="30" r="150" fill="url(#sun-glow)" />
          <circle cx="1040" cy="30" r="16" fill="#fffaf0" />
          <Wires className="text-[#1c1a17] opacity-55" />
        </g>

        {rain && (
          <g className="rain" stroke="#dfe6ee" strokeOpacity="0.3" strokeWidth="1">
            {RAIN.map((r, i) => (
              <line key={i} x1={r.x} y1={r.y - 260} x2={r.x - 4} y2={r.y - 260 + r.len} />
            ))}
            {RAIN.map((r, i) => (
              <line key={`b${i}`} x1={r.x} y1={r.y} x2={r.x - 4} y2={r.y + r.len} />
            ))}
          </g>
        )}

        <path d={ROOFS} className="fill-background" />
      </svg>

      {/* soft landing into the page */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-background" />
    </div>
  )
}

const controlClass =
  "grid size-8 place-items-center rounded-lg bg-foreground/85 text-background shadow-[0_2px_8px_-2px_rgb(0_0_0/0.4)] transition hover:bg-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"

export async function SiteHeader() {
  const weather = await getWeather()

  return (
    <header className="relative">
      <Sky rain={!!weather?.rain} />

      <div className="absolute top-3 right-3 z-10 flex gap-2 sm:top-4 sm:right-5">
        <a href={DATA.resumeUrl} target="_blank" rel="noopener noreferrer" aria-label="Open resume (PDF)" title="Resume" className={controlClass}>
          <FileText className="size-4" aria-hidden />
        </a>
        <ThemeToggle className={controlClass} />
      </div>

      <div className="relative mx-auto max-w-2xl px-5">
        <p className="flex min-h-8 flex-wrap items-center gap-x-2 pt-3 pr-24 text-[13px] text-foreground/80 tabular-nums sm:pt-4 sm:pr-0">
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
          <div className="min-w-0">
            <h1 className="text-xl font-semibold tracking-[-0.02em]">{DATA.name}</h1>
            <p className="text-sm text-muted-foreground">
              <span className="text-foreground/90">@{DATA.handle}</span> · {DATA.headline}
            </p>
          </div>
        </div>

        <TabNav items={DATA.navbar} />
      </div>
    </header>
  )
}
