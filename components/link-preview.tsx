"use client"

import { useEffect, useState, type AnchorHTMLAttributes, type PointerEvent } from "react"
import { createPortal } from "react-dom"
import { AnimatePresence, motion } from "motion/react"
import { PREVIEWS } from "@/lib/previews"

const W = 288 // card width, px
const H = 196 // card height incl. caption, px

// must match slug() in scripts/previews.sh
const slug = (url: string) =>
  url.replace(/^https?:\/\//, "").replace(/[^A-Za-z0-9]+/g, "-").replace(/^-+|-+$/g, "").toLowerCase()

// Saved screenshot from `pnpm previews` when there is one (instant); otherwise a live Microlink shot.
// ponytail: Microlink's free tier is slow on first hit and rate-limited per visitor IP; it only serves
// links that appear at runtime (open-source repos). Re-run `pnpm previews` after adding links to data.
const shot = (url: string) =>
  PREVIEWS.has(slug(url))
    ? `/previews/${slug(url)}.webp`
    : `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&meta=false&embed=screenshot.url&viewport.width=1280&viewport.height=800`

/** An external link that shows a live snapshot of the target site while hovered (mouse only; touch just follows the link). */
export function LinkPreview({ href, children, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const [at, setAt] = useState<{ x: number; y: number; below: boolean } | null>(null)
  const [loaded, setLoaded] = useState(false)
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  const open = (e: PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== "mouse") return
    const r = e.currentTarget.getBoundingClientRect()
    const below = r.top < H + 16
    setAt({
      x: Math.min(Math.max(r.left + r.width / 2, W / 2 + 8), window.innerWidth - W / 2 - 8),
      y: below ? r.bottom + 10 : r.top - 10,
      below,
    })
  }

  return (
    <>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onPointerEnter={open}
        onPointerLeave={() => setAt(null)}
        // inside a <summary> (work list), opening the link shouldn't also toggle the row
        onClick={(e) => e.stopPropagation()}
        {...rest}
      >
        {children}
      </a>
      {mounted &&
        createPortal(
          <AnimatePresence>
            {at && (
              // Tailwind v4's translate utility is the CSS `translate` property, so it doesn't fight motion's transform
              <motion.div
                key="preview"
                aria-hidden
                initial={{ opacity: 0, scale: 0.9, y: at.below ? -6 : 6 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ type: "spring", bounce: 0.25, duration: 0.35 }}
                className={`pointer-events-none fixed z-50 rounded-xl border border-border bg-card p-1.5 shadow-[0_16px_40px_-12px_rgb(0_0_0/0.55)] ${at.below ? "" : "-translate-y-full"}`}
                style={{ width: W, left: at.x - W / 2, top: at.y, transformOrigin: at.below ? "top center" : "bottom center" }}
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-muted">
                  {!loaded && <div className="absolute inset-0 animate-pulse bg-muted" />}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={shot(href)}
                    alt=""
                    width={W}
                    height={180}
                    onLoad={() => setLoaded(true)}
                    className={`size-full object-cover object-top transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0"}`}
                  />
                </div>
                <p className="truncate px-1 pt-1.5 text-xs text-muted-foreground">{new URL(href).host.replace(/^www\./, "")}</p>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  )
}
