import Image from "next/image"
import { ArrowUpRight, ChevronDown } from "lucide-react"
import type { Project } from "@/lib/types"
import { LinkPreview } from "@/components/link-preview"
import { HandNote } from "@/components/section"

function Links({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap gap-2">
      {project.links.map((link) => (
        <LinkPreview
          key={link.href}
          href={link.href}
          className={`inline-flex min-h-9 max-w-full items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
            link.type === "Website"
              ? "bg-foreground text-background hover:opacity-90"
              : "border border-border hover:bg-accent"
          }`}
        >
          <link.icon className="size-3.5" aria-hidden />
          <span className="truncate">{link.type === "Website" ? new URL(link.href).host.replace(/^www\./, "") : link.type}</span>
          <ArrowUpRight className="size-3.5 opacity-60" aria-hidden />
        </LinkPreview>
      ))}
    </div>
  )
}

function Tech({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-x-3 gap-y-1 text-[13px] text-muted-foreground">
      {items.map((t) => (
        <li key={t} className="flex items-center gap-3 not-last:after:size-0.5 not-last:after:rounded-full not-last:after:bg-muted-foreground">{t}</li>
      ))}
    </ul>
  )
}

function ProjectPreview({ project }: { project: Project }) {
  const site = project.links.find((link) => link.type === "Website")
  if (!site || !project.preview) return null

  return (
    <LinkPreview
      href={site.href}
      aria-label={`Visit ${project.title}`}
      className="mb-4 block overflow-hidden rounded-xl border border-border transition-colors hover:border-muted-foreground sm:float-right sm:mb-2 sm:ml-5 sm:w-56"
    >
      <Image src={project.preview} alt="" width={640} height={400} unoptimized className="w-full" />
    </LinkPreview>
  )
}

/** The chosen project, turned face-out on the rack. */
export function ProjectFaceOut({ project }: { project: Project }) {
  return (
    <article className="relative rounded-2xl border border-border bg-card p-5 sm:p-6">
      {project.preview && project.links.some((link) => link.type === "Website") && (
        <HandNote target="demo">try it live :)</HandNote>
      )}
      <ProjectPreview project={project} />
      <h3 className="text-2xl font-semibold tracking-[-0.025em] text-balance">{project.title}</h3>
      <p className="mt-2 max-w-[60ch] text-[15px] leading-relaxed text-muted-foreground">{project.description}</p>
      <div className="clear-both pt-4">
        <Tech items={project.technologies} />
      </div>
      <div className="mt-5">
        <Links project={project} />
      </div>
    </article>
  )
}

/** The rest of the rack, spine-out: one line each, open on attention. */
export function ProjectSpines({ projects }: { projects: Project[] }) {
  return (
    <ul className="divide-y divide-border border-y border-border">
      {projects.map((project) => (
        <li key={project.title}>
          <details name="projects" className="group">
            <summary className="flex cursor-pointer items-center gap-3 py-4 transition-colors hover:text-taxi-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
              <span className="font-medium">{project.title}</span>
              <span className="hidden min-w-0 flex-1 truncate text-[13px] text-muted-foreground sm:block">
                {project.technologies.slice(0, 3).join(" · ")}
              </span>
              <ChevronDown
                className="ml-auto size-4 shrink-0 text-muted-foreground transition-transform duration-300 group-open:rotate-180"
                aria-hidden
              />
            </summary>
            <div className="flow-root space-y-3 pb-5">
              <ProjectPreview project={project} />
              <p className="max-w-[62ch] text-[15px] leading-relaxed text-muted-foreground">{project.description}</p>
              <div className="clear-both"><Tech items={project.technologies} /></div>
              <Links project={project} />
            </div>
          </details>
        </li>
      ))}
    </ul>
  )
}
