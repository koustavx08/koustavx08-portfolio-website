import { StructuredData } from "@/components/structured-data"
import { pageMetadata } from "@/lib/seo"
import { Section } from "@/components/section"
import { ProjectFaceOut, ProjectSpines } from "@/components/projects"
import { OssContributions } from "@/components/oss-contributions"
import { DATA } from "@/data/resume"

export const metadata = pageMetadata("/projects")

export default function ProjectsPage() {
  const [lead, ...rest] = DATA.projects
  return (
    <>
      <Section title="Projects" note="things i built and actually shipped. tap a row for details :)">
        <ProjectFaceOut project={lead} />
      </Section>
      <div className="mt-8">
        <ProjectSpines projects={rest} />
      </div>
      <OssContributions />
      <StructuredData path="/projects" />
    </>
  )
}
