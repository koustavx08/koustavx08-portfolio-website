import type { ComponentType } from "react"
import type { LucideIcon } from "lucide-react"

export interface NavItem {
  href: string
  label: string
}

export interface SocialLink {
  name: string
  url: string
  icon: LucideIcon | ComponentType<{ className?: string; "aria-hidden"?: boolean }>
}

export interface StackItem {
  name: string
  slug: string
}

/** Dates are stored sortable ("YYYY-MM") so no component ever hardcodes a formatted label. */
export interface DateRange {
  start: string
  end: string | "Present"
}

export interface WorkExperience extends DateRange {
  title: string
  company: string
  /** company site; makes the company name a link */
  url?: string
  location: string
  bullets: string[]
}

export interface ProjectLink {
  type: "Website" | "Source" | "npm" | "Resources"
  href: string
  icon: LucideIcon
}

export interface Project {
  title: string
  description: string
  preview?: string
  technologies: string[]
  links: ProjectLink[]
}

export interface EducationEntry extends DateRange {
  school: string
  degree: string
  location: string
  score?: string
}

export interface LeadershipRole extends Partial<DateRange> {
  title: string
  organization: string
  /** the community's own page; makes the row a link */
  url?: string
  description?: string
  highlights?: string[]
}

export interface Achievement {
  title: string
  subtitle: string
  date: string
  sortDate: string
  description: string
}

export interface Testimonial {
  quote: string
  name: string
  designation: string
  src: string
  linkedin?: string
}
