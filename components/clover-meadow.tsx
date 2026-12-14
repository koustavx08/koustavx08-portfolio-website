import { Clover } from "florii"

// A strip of lucky clovers growing out of the bottom edge of every page: the ground under the
// Kolkata sky at the top. Fixed positions so server and client agree; each sways at its own pace.
const PATCH = [
  { x: 1, size: 54, speed: 5.2 },
  { x: 6, size: 34, speed: 4.1 },
  { x: 11, size: 70, speed: 6.3 },
  { x: 18, size: 40, speed: 4.6 },
  { x: 24, size: 58, speed: 5.7 },
  { x: 31, size: 30, speed: 3.9 },
  { x: 36, size: 46, speed: 5.0 },
  { x: 43, size: 64, speed: 6.0 },
  { x: 50, size: 36, speed: 4.4 },
  { x: 56, size: 52, speed: 5.5 },
  { x: 63, size: 32, speed: 4.0 },
  { x: 68, size: 68, speed: 6.4 },
  { x: 75, size: 42, speed: 4.8 },
  { x: 81, size: 56, speed: 5.3 },
  { x: 87, size: 34, speed: 4.2 },
  { x: 92, size: 62, speed: 5.9 },
  { x: 97, size: 40, speed: 4.5 },
]

// Fireflies drift over the patch at night only (taxi yellow: the one live thing down here).
const FIREFLIES = [8, 22, 39, 57, 73, 88].map((x, i) => ({ x, y: 18 + ((i * 23) % 40), delay: i * 0.7 }))

// a back row, smaller and fainter, fills the gaps so it reads as a patch, not a pattern
const BACK = PATCH.map((c, i) => ({ x: c.x + 3, size: Math.round(c.size * 0.6), speed: c.speed + 0.7, i }))

function Patch({ color, secondary }: { color: string; secondary: string }) {
  return (
    <>
      {BACK.map((c) => (
        <div
          key={`b${c.i}`}
          className="absolute opacity-55"
          style={{ left: `${c.x}%`, bottom: 4 + (c.i % 3) * 3, width: c.size, translate: "-50% 0" }}
        >
          <Clover size={c.size} color={color} secondaryColor={secondary} animate="sway" speed={c.speed} title="" />
        </div>
      ))}
      {PATCH.map((c, i) => (
        <div
          key={c.x}
          className="absolute"
          style={{ left: `${c.x}%`, bottom: -c.size * 0.12 - (i % 2) * 4, width: c.size, translate: "-50% 0" }}
        >
          <Clover size={c.size} color={color} secondaryColor={secondary} animate="sway" speed={c.speed} title="" />
        </div>
      ))}
    </>
  )
}

export function CloverMeadow() {
  return (
    <div aria-hidden className="pointer-events-none relative -mt-6 h-24 overflow-hidden sm:h-28">
      {/* day: fresh clover on paper */}
      <div className="dark:hidden">
        <Patch color="#8fae7c" secondary="#5d7a4f" />
      </div>
      {/* night: moonlit clover, dimmer and cooler, with fireflies */}
      <div className="hidden dark:block">
        <Patch color="#4f6b56" secondary="#34493b" />
        {FIREFLIES.map((f) => (
          <span
            key={f.x}
            className="live-dot absolute size-1 rounded-full bg-primary shadow-[0_0_6px_2px_rgb(242_194_48/0.45)]"
            style={{ left: `${f.x}%`, top: f.y, animationDelay: `${f.delay}s` }}
          />
        ))}
      </div>
    </div>
  )
}
