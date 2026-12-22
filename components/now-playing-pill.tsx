"use client"

import { LinkPreview } from "@/components/link-preview"
import { useEffect, useRef, useState } from "react"
import { AnimatePresence, MotionConfig, motion } from "motion/react"
import { ArrowUpRight, X } from "lucide-react"
import type { Track } from "@/lib/spotify"

const SPOTIFY_PATH =
  "M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"

function SpotifyMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-4 shrink-0" aria-hidden>
      <path fill="#1ed760" d={SPOTIFY_PATH} />
    </svg>
  )
}

const spring = { type: "spring", bounce: 0.28, duration: 0.5 } as const
const POLL_MS = 15_000

const clock = (ms: number) => {
  const s = Math.floor(ms / 1000)
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`
}

/** Polls the live endpoint while the tab is visible (pages stay static; this runs in the browser). */
function useLiveTrack() {
  const [track, setTrack] = useState<Track | null>(null)
  useEffect(() => {
    let stop = false
    const pull = async () => {
      if (document.visibilityState !== "visible") return
      try {
        const next = (await (await fetch("/api/now-playing", { cache: "no-store" })).json()) as Track | null
        if (next && !stop) setTrack(next)
      } catch {}
    }
    pull()
    const id = setInterval(pull, POLL_MS)
    document.addEventListener("visibilitychange", pull)
    return () => {
      stop = true
      clearInterval(id)
      document.removeEventListener("visibilitychange", pull)
    }
  }, [])
  return track
}

/** Ticks once a second so the progress bar moves between polls. */
function useNow(active: boolean) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    if (!active) return
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [active])
  return now
}

/** Pill in the bottom-right corner that pops open into a now-playing card. */
export function NowPlayingPill() {
  const track = useLiveTrack()
  const [open, setOpen] = useState(false)
  const live = !!track?.playing && track.progress !== null && !!track.duration
  const now = useNow(open && live)
  const elapsed = live && track ? Math.min(track.progress! + (now - track.at), track.duration!) : 0
  const ref = useRef<HTMLDivElement>(null)
  const label = track?.playing ? "listening to" : "last played"

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    const onDown = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false)
    window.addEventListener("keydown", onKey)
    window.addEventListener("pointerdown", onDown)
    return () => {
      window.removeEventListener("keydown", onKey)
      window.removeEventListener("pointerdown", onDown)
    }
  }, [open])

  if (!track) return null

  return (
    <MotionConfig reducedMotion="user" transition={spring}>
      <motion.div
        ref={ref}
        layout
        initial={{ opacity: 0, y: 16, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        style={{ borderRadius: 20 }}
        className="fixed right-3 bottom-3 z-40 max-w-[calc(100vw-1.5rem)] overflow-hidden border border-border bg-card/95 text-xs sm:right-5 sm:bottom-5"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {open ? (
            <motion.div
              key="card"
              layout="position"
              initial={{ opacity: 0, filter: "blur(4px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, filter: "blur(4px)" }}
              className="w-72 p-3"
            >
              <div className="flex items-center gap-2 text-muted-foreground">
                <SpotifyMark />
                {track.playing && <span className="live-dot size-1.5 rounded-full bg-primary" aria-hidden />}
                <span>{label}</span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close now playing"
                  className="ml-auto grid size-6 place-items-center rounded-full hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
                >
                  <X className="size-3.5" aria-hidden />
                </button>
              </div>
              <div className="mt-3 flex gap-3">
                {track.art && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={track.art} alt={`${track.album} cover`} width={64} height={64} className="size-16 shrink-0 rounded-lg object-cover" />
                )}
                <div className="min-w-0">
                  <p className="line-clamp-2 text-sm font-semibold leading-snug">{track.title}</p>
                  <p className="mt-0.5 truncate text-muted-foreground">{track.artist}</p>
                  <p className="truncate text-muted-foreground/80">{track.album}</p>
                </div>
              </div>
              {live && (
                <div className="mt-3">
                  <div className="h-1 overflow-hidden rounded-full bg-border" aria-hidden>
                    <div
                      className="h-full rounded-full bg-[#1ed760] transition-[width] duration-1000 ease-linear"
                      style={{ width: `${(elapsed / track.duration!) * 100}%` }}
                    />
                  </div>
                  <div className="mt-1 flex justify-between text-xs text-muted-foreground tabular-nums">
                    <span>{clock(elapsed)}</span>
                    <span>{clock(track.duration!)}</span>
                  </div>
                </div>
              )}
              <LinkPreview
                href={track.url}
                preview={{ title: track.title, detail: track.artist, image: track.art }}
                className="mt-3 flex items-center justify-center gap-1.5 rounded-full bg-foreground py-1.5 font-semibold text-background transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                Play on Spotify <ArrowUpRight className="size-3.5" aria-hidden />
              </LinkPreview>
            </motion.div>
          ) : (
            <motion.button
              key="pill"
              type="button"
              layout="position"
              onClick={() => setOpen(true)}
              aria-expanded={false}
              aria-label={`${label} ${track.title} by ${track.artist}. Show details`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex size-10 max-w-[22rem] cursor-pointer items-center justify-center gap-2 text-left min-[1280px]:h-auto min-[1280px]:w-auto min-[1280px]:py-1.5 min-[1280px]:pr-3.5 min-[1280px]:pl-2 min-[1280px]:max-w-[min(22rem,calc(50vw-23rem))] focus-visible:outline-2 focus-visible:outline-ring"
            >
              <SpotifyMark />
              {track.playing && <span className="live-dot size-1.5 shrink-0 rounded-full bg-primary" aria-hidden />}
              <span className="hidden min-w-0 truncate min-[1280px]:block">
                <span className="text-muted-foreground">{label} · </span>
                <span className="font-medium">{track.title}</span>
                <span className="text-muted-foreground"> · {track.artist}</span>
              </span>
            </motion.button>
          )}
        </AnimatePresence>
      </motion.div>
    </MotionConfig>
  )
}
