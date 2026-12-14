import type { Metadata } from "next"
import { Section } from "@/components/section"
import { WorkList } from "@/components/work-list"
import { DATA } from "@/data/resume"
import { parseDateLabel, formatDateRange } from "@/lib/date"

export const metadata: Metadata = {
  title: "Experience",
  description: `Roles, community work, wins and education of ${DATA.name}.`,
}

const byStartDesc = <T extends { start?: string }>(a: T, b: T) =>
  parseDateLabel(b.start ?? "0").getTime() - parseDateLabel(a.start ?? "0").getTime()

const work = [...DATA.work].sort(byStartDesc)
const leadership = [...DATA.leadership].sort(byStartDesc)
const achievements = [...DATA.achievements].sort(
  (a, b) => parseDateLabel(b.sortDate).getTime() - parseDateLabel(a.sortDate).getTime(),
)

const rowMeta = "shrink-0 text-[13px] tabular-nums text-muted-foreground"

export default function ExperiencePage() {
  return (
    <>
      <Section title="Work" note="Roles, newest first. Open one for what I did there.">
        <WorkList roles={work} open={2} />
      </Section>

      <Section title="Community" note="Organising, mentoring, and running events in Kolkata and beyond.">
        <ul className="space-y-5">
          {leadership.map((role) => (
            <li key={`${role.organization}-${role.title}-${role.start}`}>
              <div className="flex items-baseline justify-between gap-4">
                <p className="min-w-0 text-[15px]">
                  <span className="font-medium">{role.title}</span>{" "}
                  <span className="text-muted-foreground">at {role.organization}</span>
                </p>
                {role.start && role.end && (
                  <span className={rowMeta}>
                    {role.start === role.end ? formatDateRange(role.start, role.end).split(" – ")[0] : formatDateRange(role.start, role.end)}
                  </span>
                )}
              </div>
              {role.description && (
                <p className="mt-1 max-w-[64ch] text-sm leading-relaxed text-muted-foreground">{role.description}</p>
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
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Wins" note="Hackathons, competitions, and things I wrote.">
        <ul className="divide-y divide-border border-y border-border">
          {achievements.map((a) => (
            <li key={a.title} className="py-3.5">
              <div className="flex items-baseline justify-between gap-4">
                <p className="min-w-0 font-medium">{a.title}</p>
                <span className={rowMeta}>{a.date}</span>
              </div>
              <p className="mt-0.5 text-sm text-muted-foreground">{a.subtitle}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Education">
        <ul className="space-y-4">
          {DATA.education.map((e) => (
            <li key={`${e.school}-${e.degree}`} className="flex items-baseline justify-between gap-4">
              <div className="min-w-0">
                <p className="font-medium">{e.degree}</p>
                <p className="text-sm text-muted-foreground">
                  {e.school}
                  {e.score && <span className="tabular-nums"> · {e.score}</span>}
                </p>
              </div>
              <span className={rowMeta}>{formatDateRange(e.start, e.end)}</span>
            </li>
          ))}
        </ul>
      </Section>
    </>
  )
}
