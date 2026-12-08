export interface Photograph {
  src: string
  alt: string
  width: number
  height: number
  mobile?: string
}

export interface BrandInfo {
  name: string
  subtitle: string
  tagline: string
  announcements: readonly string[]
}

export interface NavItem {
  label: string
  link: string
}

export interface HeritagePillar {
  text: string
  lang?: string
}

export interface Chapter {
  label: string
  title: string
  accent: string
  description: string
  image: Photograph
}

export interface CraftStory {
  id: string
  title: string
  description: string
  story: string
  image: Photograph
}

export interface District {
  name: string
  craft: string
  description: string
}

export interface ArtisanDetail {
  summary: string
  description: string
}

export interface DialogContent {
  title: string
  body: string
}

export interface FooterLink {
  label: string
  href?: string
  detail?: string
  arrow?: boolean
}

export interface FooterColumn {
  title: string
  links: readonly FooterLink[]
}

export interface SocialProfile {
  label: string
  stroke?: string
  fill?: string
}

