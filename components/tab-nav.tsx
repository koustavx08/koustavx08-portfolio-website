"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "motion/react"
import { Briefcase, FolderGit2, House, PenLine, Users, type LucideIcon } from "lucide-react"
import type { NavItem } from "@/lib/types"

const ICONS: Record<string, LucideIcon> = { "/": House, "/projects": FolderGit2, "/experience": Briefcase, "/community": Users, "/blog": PenLine }

export function TabNav({ items }: { items: NavItem[] }) {
  const pathname = usePathname()

  return (
    <nav aria-label="Main" className="-mx-2 mt-6 flex overflow-x-auto [scrollbar-width:none] sm:-mx-3 sm:gap-1">
      {items.map((item) => {
        const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)
        const Icon = ICONS[item.href]
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`relative inline-flex shrink-0 items-center gap-1.5 rounded-full px-2 py-1.5 text-sm transition-colors sm:px-3 sm:text-[15px] focus-visible:outline-2 focus-visible:outline-ring ${
              active ? "font-medium text-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {active && (
              <motion.span
                layoutId="tab-active"
                className="absolute inset-0 rounded-full bg-primary/15 ring-1 ring-primary/40"
                transition={{ type: "spring", bounce: 0.15, duration: 0.45 }}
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
