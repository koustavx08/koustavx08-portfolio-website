"use client"

import { useEffect, useState, type AnchorHTMLAttributes, type ReactElement } from "react"
import { createPortal } from "react-dom"
import { ArrowUpRight, Globe, LoaderCircle } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import { PREVIEWS } from "@/lib/previews"

type Preview = { title: string; detail: string; image?: string | ReactElement | null }
type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { preview?: Preview }

// Prefer an existing screenshot, then content we already have (profiles, posts,
// tracks and pull requests). Only ask Microlink for links without either.
function screenshot(href: string, preview?: Preview) {
  // Must match slug() in scripts/previews.sh.
  const slug = href.replace(/^https?:\/\//, "").replace(/[^A-Za-z0-9]+/g, "-").replace(/^-+|-+$/g, "").toLowerCase()
  if (PREVIEWS.has(slug)) return `/previews/${slug}.webp`
  if (preview) return null
  return `https://api.microlink.io/?url=${encodeURIComponent(href)}&screenshot=true&meta=false&embed=screenshot.url&viewport.width=1280&viewport.height=800`
}

function PreviewContent({ url, preview }: { url: URL; preview?: Preview }) {
  const src = screenshot(url.href, preview)
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading")

  useEffect(() => {
    if (!src || state !== "loading") return
    const timeout = window.setTimeout(() => setState("failed"), 5000)
    return () => window.clearTimeout(timeout)
  }, [src, state])

  if (src && state !== "failed") {
    return (
      <>
        {state === "loading" && (
          <div className="absolute inset-0 flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <LoaderCircle className="size-4 motion-safe:animate-spin" />
            Loading preview…
          </div>
        )}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt=""
          referrerPolicy="no-referrer"
          onLoad={() => setState("ready")}
          onError={() => setState("failed")}
          className={`size-full object-cover object-top transition-opacity ${state === "ready" ? "opacity-100" : "opacity-0"}`}
        />
      </>
    )
  }

  const image = !src && state !== "failed" ? preview?.image : null
  return (
    <div className="flex size-full flex-col items-center justify-center gap-1.5 px-4 text-center">
      {typeof image === "string" ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={image} alt="" className="size-14 rounded-full object-cover" onError={() => setState("failed")} />
      ) : image ?? (
        <Globe className="mb-1 size-6 text-muted-foreground" />
      )}
      <p className="line-clamp-2 text-sm font-semibold text-balance">{preview?.title ?? url.hostname}</p>
      <p className="line-clamp-2 max-w-full text-xs text-muted-foreground [overflow-wrap:anywhere]">
        {preview?.detail || (url.pathname === "/" ? "Open in a new tab" : url.pathname)}
      </p>
    </div>
  )
}

function position(anchor: HTMLAnchorElement) {
  const rect = anchor.getBoundingClientRect()
  const width = Math.min(288, window.innerWidth - 16)
  const height = (width - 14) * 10 / 16 + 42
  const below = rect.top < height + 18 && window.innerHeight - rect.bottom > rect.top
  const top = below ? rect.bottom + 10 : rect.top - height - 10
  return {
    width,
    left: Math.max(8, Math.min(rect.left + (rect.width - width) / 2, window.innerWidth - width - 8)),
    top: Math.max(8, Math.min(top, window.innerHeight - height - 8)),
    transformOrigin: below ? "top center" : "bottom center",
  }
}

export function LinkPreview({ href, preview, children, ...rest }: LinkProps) {
  const [at, setAt] = useState<ReturnType<typeof position> | null>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (!at) return
    const close = () => setAt(null)
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close()
    }
    window.addEventListener("keydown", onKey)
    window.addEventListener("resize", close)
    window.addEventListener("scroll", close, true)
    return () => {
      window.removeEventListener("keydown", onKey)
      window.removeEventListener("resize", close)
      window.removeEventListener("scroll", close, true)
    }
  }, [at])

  // Email shares the social list with web links. Preserve native protocol handling.
  if (!href || !/^https?:\/\//i.test(href)) return <a href={href} {...rest}>{children}</a>

  const url = new URL(href)
  return (
    <>
      <a
        {...rest}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") setAt(position(event.currentTarget))
        }}
        onPointerLeave={() => setAt(null)}
        onFocus={(event) => {
          if (event.currentTarget.matches(":focus-visible")) setAt(position(event.currentTarget))
        }}
        onBlur={() => setAt(null)}
        onClick={(event) => {
          event.stopPropagation()
          setAt(null)
        }}
      >
        {children}
      </a>
      {at && createPortal(
        <motion.div
          aria-hidden
          initial={reduced ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          className="pointer-events-none fixed z-50 rounded-xl border border-border bg-card p-1.5"
          style={at}
        >
          <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-muted">
            <PreviewContent key={href} url={url} preview={preview} />
          </div>
          <div className="flex h-7 items-center gap-2 px-1 pt-1 text-xs text-muted-foreground">
            <span className="truncate">{url.host.replace(/^www\./, "")}</span>
            <ArrowUpRight className="ml-auto size-3.5 shrink-0" />
          </div>
        </motion.div>,
        document.body,
      )}
    </>
  )
}
