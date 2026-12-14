import type { MetadataRoute } from "next"
import { DATA } from "@/data/resume"

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/projects", "/experience"].map((path) => ({
    url: `${DATA.url}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: path ? 0.8 : 1,
  }))
}
