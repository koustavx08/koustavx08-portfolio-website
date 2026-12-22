import { DATA } from "@/data/resume"
import { absoluteUrl, pages } from "@/lib/seo"

export const dynamic = "force-static"

export function GET() {
  const urls = Object.entries(pages).map(([path, page]) => `- ${absoluteUrl(path)} — ${page.title}`)

  return new Response(`name: ${DATA.name}
handle: @${DATA.handle}
canonical: ${DATA.url}
location: ${DATA.location}
description: ${DATA.description}
sitemap: ${absoluteUrl("/sitemap.xml")}
robots: ${absoluteUrl("/robots.txt")}
llms: ${absoluteUrl("/llms.txt")}
agent: ${absoluteUrl("/agent.md")}
resume: ${absoluteUrl(DATA.resumeUrl)}

Public pages
${urls.join("\n")}
`, { headers: { "Content-Type": "text/plain; charset=utf-8" } })
}
