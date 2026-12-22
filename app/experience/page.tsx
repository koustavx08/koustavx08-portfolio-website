import { StructuredData } from "@/components/structured-data"
import { pageMetadata } from "@/lib/seo"
import { Section } from "@/components/section"
import { WorkList } from "@/components/work-list"
import { DATA } from "@/data/resume"
import { parseDateLabel, formatDateRange } from "@/lib/date"

export const metadata = pageMetadata("/experience")

const byStartDesc = <T extends { start?: string }>(a: T, b: T) =>
  parseDateLabel(b.start ?? "0").getTime() - parseDateLabel(a.start ?? "0").getTime()

const work = [...DATA.work].sort(byStartDesc)

const rowMeta = "shrink-0 text-[13px] tabular-nums text-muted-foreground"

export default function ExperiencePage() {
  return (
    <>
      <Section title="Work" note="newest first. tap one to see what i actually did there ;)">
        <WorkList roles={work} open={2} />
      </Section>

      <Section title="Education">
        <ul className="space-y-4">
          {DATA.education.map((e) => (
            <li key={`${e.school}-${e.degree}`} className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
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
      <StructuredData path="/experience" />
    </>
  )
}
