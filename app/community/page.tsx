import { StructuredData } from "@/components/structured-data"
import { pageMetadata } from "@/lib/seo"
import { ArrowUpRight } from "lucide-react"
import { Section } from "@/components/section"
import { LinkPreview } from "@/components/link-preview"
import { DATA } from "@/data/resume"
import { parseDateLabel, formatDateRange } from "@/lib/date"

export const metadata = pageMetadata("/community")

const time = (label?: string) => parseDateLabel(label ?? "0").getTime()

// Ongoing roles first ("Present" parses as the max date), then past roles by when they ended.
const leadership = [...DATA.leadership].sort(
  (a, b) => time(b.end) - time(a.end) || time(b.start) - time(a.start),
)
const achievements = [...DATA.achievements].sort(
  (a, b) => parseDateLabel(b.sortDate).getTime() - parseDateLabel(a.sortDate).getTime(),
)

const rowMeta = "shrink-0 text-[13px] tabular-nums text-muted-foreground"

export default function CommunityPage() {
  return (
    <>
      <Section title="Community" note="Meetups, hackathons and developer communities in Kolkata and beyond." aside="meet up soon?">
        <ul className="-mx-3 divide-y divide-border">
          {leadership.map((role) => {
            const body = (
              <>
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <p className="min-w-0 text-base">
                    <span className="font-medium">{role.title}</span>{" "}
                    <span className="text-muted-foreground">
                      at{" "}
                      <span className={role.url ? "text-foreground underline decoration-border underline-offset-[3px] transition-colors group-hover:decoration-taxi-ink" : ""}>
                        {role.organization}
                      </span>
                    </span>
                    {role.url && (
                      <ArrowUpRight
                        className="ml-1 inline size-3.5 -translate-y-px text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-taxi-ink"
                        aria-hidden
                      />
                    )}
                  </p>
                  {role.start && role.end && (
                    <span className={rowMeta}>
                      {role.start === role.end ? formatDateRange(role.start, role.end).split(" – ")[0] : formatDateRange(role.start, role.end)}
                    </span>
                  )}
                </div>
                {role.description && (
                  <p className="mt-1 max-w-[64ch] text-[15px] leading-relaxed text-muted-foreground">{role.description}</p>
                )}
                {role.highlights && (
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {role.highlights.map((h) => (
                      <li key={h} className="rounded-full bg-secondary px-2 py-0.5 text-xs font-medium text-foreground tabular-nums">
                        {h}
                      </li>
                    ))}
                  </ul>
                )}
              </>
            )
            return (
              <li key={`${role.organization}-${role.title}-${role.start}`}>
                {role.url ? (
                  <LinkPreview
                    href={role.url}
                    className="group block rounded-xl px-3 py-4 transition-colors hover:bg-card focus-visible:outline-2 focus-visible:outline-ring"
                  >
                    {body}
                  </LinkPreview>
                ) : (
                  <div className="px-3 py-4">{body}</div>
                )}
              </li>
            )
          })}
        </ul>
      </Section>

      <Section title="Wins" note="Hackathons, competitions and a few happy accidents :)">
        <ul className="divide-y divide-border border-y border-border">
          {achievements.map((a) => (
            <li key={a.title} className="py-3.5">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <p className="min-w-0 font-medium">{a.title}</p>
                <span className={rowMeta}>{a.date}</span>
              </div>
              <p className="mt-0.5 text-sm text-muted-foreground">{a.subtitle}</p>
            </li>
          ))}
        </ul>
      </Section>

      <StructuredData path="/community" />
    </>
  )
}
