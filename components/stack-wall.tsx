import { DATA } from "@/data/resume"

export function StackWall() {
  return (
    <ul className="flex flex-wrap gap-2">
      {DATA.stack.map((item) => (
        <li
          key={item.name}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-sm"
        >
          <span
            aria-hidden
            className="size-3.5 shrink-0 bg-current opacity-80"
            style={{
              mask: `url(/stack/${item.slug}.svg) center / contain no-repeat`,
              WebkitMask: `url(/stack/${item.slug}.svg) center / contain no-repeat`,
            }}
          />
          {item.name}
        </li>
      ))}
    </ul>
  )
}
