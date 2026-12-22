import { ArrowUpRight, ChevronDown } from "lucide-react"
import type { WorkExperience } from "@/lib/types"
import { LinkPreview } from "@/components/link-preview"
import { formatDateRange, formatDuration } from "@/lib/date"

export function WorkList({ roles, open = 0 }: { roles: WorkExperience[]; open?: number }) {
  return (
    <ol className="divide-y divide-border border-y border-border">
      {roles.map((role, i) => (
        <li key={`${role.company}-${role.title}`}>
          <details className="group" open={i < open}>
            <summary className="grid cursor-pointer grid-cols-[1fr_auto] items-start gap-x-3 gap-y-1 py-4 transition-colors hover:text-taxi-ink sm:grid-cols-[1fr_auto_auto] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
              <div className="min-w-0 flex-1">
                <p className="font-medium">
                  {role.title} <span className="text-muted-foreground">at</span>{" "}
                  {role.url ? (
                    <LinkPreview
                      href={role.url}
                      className="underline decoration-border underline-offset-[3px] transition-colors hover:text-taxi-ink hover:decoration-taxi-ink"
                    >
                      {role.company}
                      <ArrowUpRight className="ml-0.5 inline size-3.5 -translate-y-px text-muted-foreground" aria-hidden />
                    </LinkPreview>
                  ) : (
                    role.company
                  )}
                  {role.end === "Present" && (
                    <span className="ml-2 inline-flex translate-y-[-1px] items-center gap-1 rounded-full bg-primary/15 px-2 py-0.5 align-middle text-xs font-medium text-taxi-ink">
                      <span className="live-dot size-1.5 rounded-full bg-primary" aria-hidden />
                      now
                    </span>
                  )}
                </p>
                <p className="mt-0.5 text-[13px] text-muted-foreground">{role.location}</p>
              </div>
              <div className="col-start-1 flex flex-wrap gap-x-2 text-[13px] sm:col-start-auto sm:block sm:text-right tabular-nums text-muted-foreground">
                <p>{formatDateRange(role.start, role.end)}</p>
                <p>{formatDuration(role.start, role.end)}</p>
              </div>
              <ChevronDown
                className="col-start-2 row-start-1 mt-1 size-4 sm:col-start-3 shrink-0 text-muted-foreground transition-transform duration-300 group-open:rotate-180"
                aria-hidden
              />
            </summary>
            <ul className="max-w-[64ch] list-disc space-y-1.5 pb-5 pl-5 text-[15px] leading-relaxed text-muted-foreground marker:text-muted-foreground/70">
              {role.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </details>
        </li>
      ))}
    </ol>
  )
}
