"use client"

import { useEffect, useState } from "react"

const fmt = new Intl.DateTimeFormat("en-IN", { hour: "numeric", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata" })

/** Kolkata local time; renders after mount so server and client markup agree. Snaps, never tweens. */
export function LiveClock() {
  const [now, setNow] = useState<string | null>(null)

  useEffect(() => {
    const tick = () => setNow(fmt.format(new Date()).toLowerCase())
    tick()
    const id = setInterval(tick, 15_000)
    return () => clearInterval(id)
  }, [])

  return <time className="inline-block min-w-[4.5em] whitespace-nowrap">{now ?? " "}</time>
}
