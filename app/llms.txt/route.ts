import { DATA } from "@/data/resume"
import { absoluteUrl, pages } from "@/lib/seo"

export const dynamic = "force-static"

export function GET() {
  const links = Object.entries(pages).map(([path, page]) => {
    const title = path === "/" ? "Home" : page.title.split(" | ")[0]
    return `- [${title}](${absoluteUrl(path)})`
  })

  return new Response(`# ${DATA.name}

> ${DATA.description}

## Portfolio

- [Full profile in Markdown](${absoluteUrl("/agent.md")})
- [Résumé (PDF)](${absoluteUrl(DATA.resumeUrl)})
- [Contact](${absoluteUrl("/#contact")})

## Pages

${links.join("\n")}

## Optional

- [Site metadata](${absoluteUrl("/seo.txt")})
- [Sitemap](${absoluteUrl("/sitemap.xml")})
`, { headers: { "Content-Type": "text/plain; charset=utf-8" } })
}
