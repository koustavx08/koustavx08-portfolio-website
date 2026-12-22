import { LinkPreview } from "@/components/link-preview"
import { Portrait } from "@/components/portrait"
import { Wire } from "@/components/section"
import { CloverMeadow } from "@/components/clover-meadow"
import { DATA } from "@/data/resume"

const socials = Object.values(DATA.contact.social)

export function Footer() {
  return (
    <footer>
      <div className="portfolio-column pb-6">
      <Wire />
      <div className="mt-8 flex flex-col items-center gap-3 text-center text-sm text-muted-foreground">
        <p>thanks for stopping by :)</p>
        <ul className="flex items-center gap-1">
          {socials.map((s) => (
            <li key={s.name}>
              <LinkPreview
                href={s.url}
                preview={{ title: DATA.name, detail: `@${DATA.handle}`, image: <Portrait compact /> }}
                aria-label={s.name}
                className="grid size-9 place-items-center rounded-full transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
              >
                <s.icon className="size-4" aria-hidden />
              </LinkPreview>
            </li>
          ))}
        </ul>
        <p className="text-xs">
          © {new Date().getFullYear()} {DATA.name} · Kolkata
        </p>
      </div>
      </div>
      <CloverMeadow />
    </footer>
  )
}
