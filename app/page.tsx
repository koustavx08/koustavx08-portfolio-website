import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { LinkPreview } from "@/components/link-preview"
import { Section, Wire, chipClass, linkClass } from "@/components/section"
import { GithubGraph } from "@/components/github-graph"
import { StackWall } from "@/components/stack-wall"
import { ProjectFaceOut } from "@/components/projects"
import { ContactSection } from "@/components/contact-section"
import { DATA } from "@/data/resume"
import { testimonials } from "@/data/testimonials"
import { parseDateLabel, formatDateRange } from "@/lib/date"

const socials = Object.values(DATA.contact.social)
const recentRoles = [...DATA.work]
  .sort((a, b) => parseDateLabel(b.start).getTime() - parseDateLabel(a.start).getTime())
  .slice(0, 3)

const moreLink =
  "mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"

export default function Home() {
  return (
    <>
      <Section title="About">
        <div className="space-y-3 text-[15px] leading-relaxed text-muted-foreground">
          <p>{DATA.summary}</p>
          <p>
            Reach me at{" "}
            <a href={`mailto:${DATA.contact.email}`} className={linkClass}>
              {DATA.contact.email}
            </a>
            , or read the formal version in my{" "}
            <a href={DATA.resumeUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
              resume
            </a>
            .
          </p>
        </div>
      </Section>

      <Section title="Find me">
        <ul className="flex flex-wrap gap-2">
          {socials.map((s) => (
            <li key={s.name}>
              <a
                href={s.url}
                target={s.url.startsWith("http") ? "_blank" : undefined}
                rel={s.url.startsWith("http") ? "noopener noreferrer" : undefined}
                className={chipClass}
              >
                <s.icon className="size-3.5" aria-hidden />
                {s.name}
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <Wire />

      <Section title="Right now" note="live from github, yes i actually commit ;)">
        <GithubGraph />
      </Section>

      <Section title="Stack" note="the usual suspects.">
        <StackWall />
      </Section>

      <Wire />

      <Section title="Selected work" note="the one i'd show you first :)">
        <ProjectFaceOut project={DATA.projects[0]} />
        <Link href="/projects" className={moreLink}>
          All {DATA.projects.length} projects <ArrowRight className="size-3.5" aria-hidden />
        </Link>
      </Section>

      <Section title="Lately" note="where i've been building lately.">
        <ul className="space-y-3">
          {recentRoles.map((role) => (
            <li key={`${role.company}-${role.title}`} className="flex items-baseline justify-between gap-4 text-[15px]">
              <span className="min-w-0">
                <span className="font-medium">{role.title}</span>{" "}
                <span className="text-muted-foreground">
                  at{" "}
                  {role.url ? (
                    <LinkPreview
                      href={role.url}
                      className="text-foreground underline decoration-border underline-offset-[3px] transition-colors hover:text-taxi-ink hover:decoration-taxi-ink"
                    >
                      {role.company}
                      <ArrowUpRight className="ml-0.5 inline size-3.5 -translate-y-px text-muted-foreground" aria-hidden />
                    </LinkPreview>
                  ) : (
                    role.company
                  )}
                </span>
              </span>
              <span className="shrink-0 text-[13px] tabular-nums text-muted-foreground">
                {formatDateRange(role.start, role.end)}
              </span>
            </li>
          ))}
        </ul>
        <Link href="/experience" className={moreLink}>
          Full experience <ArrowRight className="size-3.5" aria-hidden />
        </Link>
      </Section>

      <Wire />

      <Section title="Kind words" note="people said nice things. i'm not crying, you are :')">
        <div className="space-y-8">
          {testimonials.map((t) => (
            <figure key={t.name}>
              <blockquote className="text-[15px] leading-relaxed text-pretty">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="mt-3 flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={t.src} alt="" width={36} height={36} className="size-9 rounded-full object-cover" />
                <div className="text-sm">
                  <a href={t.linkedin} target="_blank" rel="noopener noreferrer" className="font-medium hover:text-taxi-ink">
                    {t.name}
                  </a>
                  <p className="text-muted-foreground">{t.designation}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Wire />

      <ContactSection />
    </>
  )
}
