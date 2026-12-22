import { DATA } from "@/data/resume"
import { formatDateRange } from "@/lib/date"
import { absoluteUrl } from "@/lib/seo"

export function agentProfile() {
  const profiles = Object.values(DATA.contact.social)
    .filter((profile) => profile.url.startsWith("https://"))
    .map((profile) => `[${profile.name}](${profile.url})`)

  const projects = DATA.projects.map((project) => {
    const links = project.links.map((link) => `[${link.type}](${link.href})`)
    return `### ${project.title}

${project.description}

${project.technologies.join(", ")}

${links.join(" · ")}`
  })

  const roles = DATA.work.map((role) => `### ${role.title} at ${role.company}

${formatDateRange(role.start, role.end)} · ${role.location}

${role.bullets.map((bullet) => `- ${bullet}`).join("\n")}`)

  const education = DATA.education.map((entry) =>
    `- ${entry.degree}, ${entry.school} (${formatDateRange(entry.start, entry.end)})`,
  )
  const community = DATA.leadership.map((role) => {
    const dates = role.start && role.end ? ` (${formatDateRange(role.start, role.end)})` : ""
    return `- ${role.title} at ${role.organization}${dates}. ${role.description ?? ""}`.trimEnd()
  })
  const achievements = DATA.achievements.map((item) => `- ${item.date} — ${item.title}. ${item.subtitle}`)

  return `# ${DATA.name}

> ${DATA.headline} based in ${DATA.location}.

${DATA.intro}

${DATA.summary}

- [Portfolio](${absoluteUrl("/")})
- [Résumé (PDF)](${absoluteUrl(DATA.resumeUrl)})
- [${DATA.contact.email}](mailto:${DATA.contact.email})
- ${profiles.join(" · ")}

## Skills

${DATA.stack.map((skill) => skill.name).join(", ")}

## Projects

${projects.join("\n\n")}

## Work experience

${roles.join("\n\n")}

## Education

${education.join("\n")}

## Community

${community.join("\n")}

## Achievements

${achievements.join("\n")}

## Writing

- [Latest articles](${absoluteUrl("/blog")})
- [Medium](https://medium.com/@${DATA.handle})
`
}
