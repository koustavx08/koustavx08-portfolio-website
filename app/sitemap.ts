import type { MetadataRoute } from "next"
import { absoluteUrl, pages } from "@/lib/seo"

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.keys(pages).map((path) => ({ url: absoluteUrl(path) }))
}
