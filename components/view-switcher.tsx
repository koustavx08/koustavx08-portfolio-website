"use client"

import { useState, type ReactNode } from "react"
import { LayoutGrid, List } from "lucide-react"

export function ViewSwitcher({ children }: { children: ReactNode }) {
  const [list, setList] = useState(false)

  return (
    <div className="group/view" data-layout={list ? "list" : "grid"}>
      <div role="group" aria-label="Display options" className="mb-2 flex justify-end gap-1">
        {[{ label: "List", Icon: List }, { label: "Grid", Icon: LayoutGrid }].map(({ label, Icon }) => (
          <button
            key={label}
            type="button"
            title={`${label} view`}
            aria-label={`${label} view`}
            aria-pressed={list === (label === "List")}
            onClick={() => setList(label === "List")}
            className="grid size-9 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-card aria-pressed:bg-card aria-pressed:text-foreground"
          >
            <Icon className="size-4" aria-hidden />
          </button>
        ))}
      </div>
      <ul className={list ? "divide-y divide-border" : "grid gap-x-5 gap-y-7 sm:grid-cols-2"}>
        {children}
      </ul>
    </div>
  )
}
