import type { Metadata } from "next"
import { DATA } from "@/data/resume"

export const siteName = `${DATA.name} Portfolio`
export const absoluteUrl = (path: string) => new URL(path, DATA.url).href

export const pages = {
  "/": {
    title: `${DATA.name} | ${DATA.headline}`,
    description: DATA.description,
  },
  "/projects": {
    title: `Software Projects & Open Source | ${DATA.name}`,
    description: `Explore ${DATA.name}'s full-stack, AI and Web3 projects, including RecoverAI, SynthaMint and Signal, with live demos, source code and open-source contributions.`,
  },
  "/experience": {
    title: `Work Experience & Education | ${DATA.name}`,
    description: `Explore ${DATA.name}'s engineering work at akipoly and Modelsuite.ai, AI and backend internships, and information technology studies at Techno Main Salt Lake.`,
  },
  "/community": {
    title: `Developer Communities & Hackathons | ${DATA.name}`,
    description: `${DATA.name}'s community work in Kolkata, from organising hackathons and mentoring developers to running events with React Kolkata and CalTech Circle.`,
  },
  "/blog": {
    title: `Engineering Blog | ${DATA.name}`,
    description: `Read ${DATA.name}'s articles on building software, Web3, hackathons and developer communities, with links to the original posts on Medium.`,
  },
}

export type PagePath = keyof typeof pages

export function pageMetadata(path: PagePath): Metadata {
  const { title, description } = pages[path]
  const url = absoluteUrl(path)
  const image = {
    url: absoluteUrl("/portfolio.png"),
    width: 1200,
    height: 630,
    alt: `${DATA.name}, ${DATA.headline} in ${DATA.location}`,
  }

  return {
    title,
    description,
    alternates: { canonical: url },
    robots: {
      index: true,
      follow: true,
      googleBot: { "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    },
    openGraph: { type: "website", locale: "en_IN", title, description, url, siteName, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  }
}
