// Medium posts from the public RSS feed, so every new story shows up on its own.
// ponytail: regex over Medium's fixed RSS shape instead of an XML parser; the feed only carries the
// latest 10 stories. Swap in a parser if Medium ever changes the format.

export type Post = {
  title: string
  url: string
  date: string
  tags: string[]
  cover: string | null
  excerpt: string
  minutes: number
}

const cdata = (s: string) => s.replace(/^<!\[CDATA\[|\]\]>$/g, "").trim()
const text = (html: string) =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#39;|&rsquo;|’/g, "'")
    .replace(/&quot;|&ldquo;|&rdquo;/g, '"')
    .replace(/&[a-z#0-9]+;/g, " ")
    .replace(/\s+/g, " ")
    .trim()

// Medium's image server crops and resizes on request: a 2x thumbnail instead of the 1024px original.
const thumb = (src?: string) => (src ? `https://miro.medium.com/v2/resize:fill:224:160/${src.split("/").pop()}` : null)

export async function getPosts(user: string): Promise<Post[]> {
  try {
    const res = await fetch(`https://medium.com/feed/@${user}`, {
      headers: { "User-Agent": "Mozilla/5.0 (portfolio feed reader)" },
      next: { revalidate: 3600 },
    })
    if (!res.ok) return []
    const xml = await res.text()
    return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(([, item]) => {
      const tag = (name: string) => cdata(item.match(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`))?.[1] ?? "")
      const html = tag("content:encoded")
      const paragraphs = [...html.matchAll(/<p>([\s\S]*?)<\/p>/g)].map(([, p]) => text(p)).filter(Boolean)
      return {
        title: tag("title"),
        url: tag("link").split("?")[0],
        date: new Date(tag("pubDate")).toISOString(),
        tags: [...item.matchAll(/<category>([\s\S]*?)<\/category>/g)].map(([, c]) => cdata(c)),
        cover: thumb(html.match(/<img[^>]+src="([^"]+)"/)?.[1]),
        excerpt: paragraphs[0] ?? "",
        minutes: Math.max(1, Math.round(text(html).split(" ").length / 230)),
      }
    })
  } catch {
    return []
  }
}
