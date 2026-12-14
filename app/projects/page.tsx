import type { Metadata } from "next"
import { Section, Wire } from "@/components/section"
import { ProjectFaceOut, ProjectSpines } from "@/components/projects"
import { OssContributions } from "@/components/oss-contributions"
import { DATA } from "@/data/resume"

export const metadata: Metadata = {
  title: "Projects",
  description: `Things ${DATA.name} has built and shipped.`,
}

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
      <Wire />
      <OssContributions />
    </>
  )
}
