"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "motion/react"
import { Briefcase, FolderGit2, House, type LucideIcon } from "lucide-react"
import type { NavItem } from "@/lib/types"

const ICONS: Record<string, LucideIcon> = { "/": House, "/projects": FolderGit2, "/experience": Briefcase }

export function TabNav({ items }: { items: NavItem[] }) {
  const pathname = usePathname()

  return (
    <nav aria-label="Main" className="-mx-3 mt-6 flex gap-1 overflow-x-auto">
      {items.map((item) => {
        const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)
        const Icon = ICONS[item.href]
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`relative inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[15px] transition-colors focus-visible:outline-2 focus-visible:outline-ring ${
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
            {Icon && <Icon className={`relative size-4 ${active ? "text-taxi-ink" : ""}`} aria-hidden />}
            <span className="relative">{item.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}
