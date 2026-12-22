"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, useReducedMotion } from "motion/react"
import { Briefcase, FolderGit2, House, PenLine, Users, type LucideIcon } from "lucide-react"
import type { NavItem } from "@/lib/types"

const ICONS: Record<string, LucideIcon> = { "/": House, "/projects": FolderGit2, "/experience": Briefcase, "/community": Users, "/blog": PenLine }

export function TabNav({ items }: { items: NavItem[] }) {
  const pathname = usePathname()
  const reducedMotion = useReducedMotion()

  return (
    <nav aria-label="Main" className="-mx-2 mt-4 flex items-center justify-between overflow-x-auto px-1 py-1 [scrollbar-width:none] sm:mx-0 sm:justify-start sm:gap-1 sm:px-0">
      {items.map((item) => {
        const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)
        const Icon = ICONS[item.href]
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`relative inline-flex shrink-0 items-center gap-1.5 rounded-full px-1 min-[350px]:px-1.5 py-2 text-[13px] transition-colors min-[390px]:px-2 min-[390px]:text-sm sm:px-3 sm:text-[15px] focus-visible:-outline-offset-2 focus-visible:outline-2 focus-visible:outline-ring ${
              active ? "font-semibold text-taxi-ink" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {active && (
              <motion.span
                layoutId="tab-active"
                className="absolute inset-0 rounded-full border border-taxi-ink/30 bg-primary/15"
                transition={reducedMotion ? { duration: 0 } : { type: "spring", bounce: 0.15, duration: 0.45 }}
              />
            )}
            {Icon && <Icon className={`relative hidden size-4 sm:block ${active ? "text-taxi-ink" : ""}`} aria-hidden />}
            <span className="relative">{item.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}
