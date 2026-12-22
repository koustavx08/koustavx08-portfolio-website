import { DATA } from "@/data/resume"
import { absoluteUrl, pages, siteName, type PagePath } from "@/lib/seo"
import type { Post } from "@/lib/medium"

const person = { "@id": absoluteUrl("/#person") }
const website = { "@id": absoluteUrl("/#website") }

function mainEntity(path: PagePath, posts: Post[]) {
  if (path === "/") return person
  if (path === "/projects") {
    return {
      "@type": "ItemList",
      itemListElement: DATA.projects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "SoftwareSourceCode",
          name: project.title,
          description: project.description,
          author: person,
          url: project.links.find((link) => link.type === "Website")?.href,
          codeRepository: project.links.find((link) => link.type === "Source")?.href,
          keywords: project.technologies,
        },
      })),
    }
  }
  if (path === "/blog" && posts.length) {
    return {
      "@type": "Blog",
      name: pages[path].title,
      author: person,
      blogPost: posts.map((post) => ({
        "@type": "BlogPosting",
        headline: post.title,
        url: post.url,
        datePublished: post.date,
        author: person,
      })),
    }
  }
}

export function StructuredData({ path, posts = [] }: { path: PagePath; posts?: Post[] }) {
  const url = absoluteUrl(path)
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        ...person,
        "@type": "Person",
        name: DATA.name,
        alternateName: `@${DATA.handle}`,
        url: DATA.url,
        image: absoluteUrl(DATA.avatarUrl),
        jobTitle: DATA.headline,
        homeLocation: { "@type": "Place", name: DATA.location },
        sameAs: Object.values(DATA.contact.social).map((s) => s.url).filter((url) => url.startsWith("https://")),
      },
      { ...website, "@type": "WebSite", url: DATA.url, name: siteName, author: person },
      {
        "@type": path === "/" ? "ProfilePage" : "CollectionPage",
        "@id": `${url}#page`,
        url,
        name: pages[path].title,
        description: pages[path].description,
        inLanguage: "en",
        isPartOf: website,
        about: person,
        mainEntity: mainEntity(path, posts),
      },
    ],
  }

  // Keep external post titles from closing the script element.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
}
