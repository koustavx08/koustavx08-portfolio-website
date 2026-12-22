import { StructuredData } from "@/components/structured-data"
import { pageMetadata } from "@/lib/seo"
import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { LinkPreview } from "@/components/link-preview"
import { Portrait } from "@/components/portrait"
import { HandNote, Section, SectionHeading, Wire, chipClass, linkClass } from "@/components/section"
import { GithubGraph } from "@/components/github-graph"
import { StackWall } from "@/components/stack-wall"
import { ProjectFaceOut } from "@/components/projects"
import { ContactSection } from "@/components/contact-section"
import { DATA } from "@/data/resume"
import { testimonials } from "@/data/testimonials"
import { parseDateLabel, formatDateRange } from "@/lib/date"

export const metadata = pageMetadata("/")

const akipoly = DATA.work.find((role) => role.company === "akipoly")
const samarth = DATA.leadership.find((role) => role.organization === "Samarth TMSL")
const socials = Object.values(DATA.contact.social)
const recentRoles = [...DATA.work]
  .sort((a, b) => parseDateLabel(b.start).getTime() - parseDateLabel(a.start).getTime())
  .slice(0, 3)

const moreLink =
  "inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-taxi-ink"

const iconColors: Record<string, string> = {
  LinkedIn: "text-blue-600 dark:text-blue-400",
  Instagram: "text-pink-600 dark:text-pink-400",
  Email: "text-orange-700 dark:text-orange-300",
}

export default function Home() {
  return (
    <>
      <Section title="About">
        <div className="space-y-4 leading-7 text-pretty text-muted-foreground">
          <p>{DATA.intro}</p>
          <p>
            I’m a co-founder of{" "}
            <LinkPreview href={akipoly?.url} className={linkClass}>akipoly</LinkPreview>
            {" "}and Technical Co Head at{" "}
            <LinkPreview href={samarth?.url} className={linkClass}>Samarth TMSL</LinkPreview>.
            {" "}I also organise hackathons and mentor developers in{" "}
            <Link href="/community" className={linkClass}>Kolkata’s tech communities</Link>.
          </p>
          <p>
            Reach me on <LinkPreview href={DATA.contact.social.X.url} className={linkClass}>X</LinkPreview>
            {" "}or email me at{" "}
            <a href={`mailto:${DATA.contact.email}`} className={`${linkClass} [overflow-wrap:anywhere]`}>
              {DATA.contact.email}
            </a>.
          </p>
          <p>
            See what I’m building on{" "}
            <LinkPreview href={DATA.contact.social.GitHub.url} className={linkClass}>GitHub</LinkPreview>
            {" "}or take a look at my{" "}
            <a href={DATA.resumeUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>resume</a>.
          </p>
        </div>
      </Section>

      <section className="relative mt-6">
        <SectionHeading title="Find me" aside="come say hi :)" pointTo="chips" />
        <ul className="mt-2 grid grid-cols-2 gap-2 min-[345px]:grid-cols-3 sm:flex sm:flex-wrap sm:gap-3">
          {socials.map((s) => (
            <li key={s.name}>
              <LinkPreview
                href={s.url}
                preview={{ title: DATA.name, detail: `@${DATA.handle}`, image: <Portrait compact /> }}
                aria-label={s.name}
                className={`${chipClass} w-full justify-center sm:w-auto`}
              >
                <s.icon className={`size-4 ${iconColors[s.name] ?? ""}`} aria-hidden />
                {s.name}
              </LinkPreview>
            </li>
          ))}
        </ul>
      </section>

      <Wire />

      <GithubGraph />

      <Section title="Selected work" note="the one i'd show you first :)">
        <ProjectFaceOut project={DATA.projects[0]} />
        <Link href="/projects" className={`mt-4 ${moreLink}`}>
          All {DATA.projects.length} projects <ArrowRight className="size-3.5" aria-hidden />
        </Link>
      </Section>

      <Section title="Lately" note="where i've been building lately.">
        <ul className="divide-y divide-border border-y">
          {recentRoles.map((role) => (
            <li key={`${role.company}-${role.title}`} className="flex flex-col gap-1 py-3 text-[15px] sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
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
        <div className="relative mt-4 flex items-center gap-3">
          <Link href="/experience" className={moreLink}>
            Full experience <ArrowRight className="size-3.5" aria-hidden />
          </Link>
          <HandNote target="experience">the full story</HandNote>
        </div>
      </Section>

      <Wire />

      <Section title="Stack" aside="my everyday tools" pointTo="chips">
        <StackWall />
      </Section>

      <Wire />

      <Section title="Kind words" note="People said nice things. I’m not crying, you are :’)">
        <div className="space-y-8">
          {testimonials.map((t) => (
            <figure key={t.name}>
              <blockquote className="text-[15px] leading-relaxed text-pretty">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="mt-3 flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={t.src} alt="" width={36} height={36} className="size-9 rounded-full object-cover" />
                <div className="text-sm">
                  <LinkPreview
                    href={t.linkedin}
                    preview={{ title: t.name, detail: t.designation, image: t.src }}
                    className="font-medium hover:text-taxi-ink"
                  >
                    {t.name}
                  </LinkPreview>
                  <p className="text-muted-foreground">{t.designation}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Wire />

      <ContactSection />
      <StructuredData path="/" />
    </>
  )
}
