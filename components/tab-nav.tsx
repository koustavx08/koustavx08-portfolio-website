"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, useReducedMotion } from "motion/react"
import { BriefcaseBusiness, Layers, House, Pencil, Users, type LucideIcon } from "lucide-react"
import type { NavItem } from "@/lib/types"

const ICONS: Record<string, LucideIcon> = {
  "/": House,
  "/projects": Layers,
  "/experience": BriefcaseBusiness,
  "/community": Users,
  "/blog": Pencil,
}

export function TabNav({ items }: { items: NavItem[] }) {
  const path = usePathname()
  // On Vercel, ISR re-renders the home page as "/index"; the browser says "/". Unmatched, they break hydration.
  const pathname = path === "/index" ? "/" : path
  const reducedMotion = useReducedMotion()

  return (
    <nav aria-label="Main" className="-mx-2 mt-6 flex flex-wrap items-center gap-x-1 gap-y-1 sm:-mx-3 sm:mt-7 sm:gap-x-2">
      {items.map((item) => {
        const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)
        const Icon = ICONS[item.href]
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`relative inline-flex shrink-0 items-center gap-1.5 rounded-full px-2 py-1.5 text-[15px] tracking-tight transition-colors min-[375px]:text-base sm:px-3 sm:text-[17px] focus-visible:-outline-offset-2 focus-visible:outline-2 focus-visible:outline-ring ${
              active ? "font-semibold text-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {active && (
              <motion.span
                layoutId="tab-active"
                className="absolute inset-0 rounded-full bg-card"
                transition={reducedMotion ? { duration: 0 } : { type: "spring", bounce: 0.15, duration: 0.45 }}
              />
            )}
            <Icon className="relative size-4" aria-hidden />
            <span className="relative">{item.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}
