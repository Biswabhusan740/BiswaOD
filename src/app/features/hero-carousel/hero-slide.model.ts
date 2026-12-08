export type HeroSlideLayout = 'composite-campaign' | 'editorial-still'

export interface HeroImageAsset {
  src: string
  alt: string
  width: number
  height: number
  mobileSrc?: string
}

export interface HeroCta {
  label: string
  href: string
}

export interface HeroSlide {
  id: string
  indexLabel: string
  chapterLabel: string
  layout: HeroSlideLayout
  displayTitle: string
  headline: string
  headlineAccent: string
  description: string
  primaryCta: HeroCta
  secondaryCta?: HeroCta
  backgroundColor: string
  backgroundImage: HeroImageAsset
  primaryModelImage: HeroImageAsset
  secondaryModelImage?: HeroImageAsset
  decorativeImage?: HeroImageAsset
  mobileImage?: HeroImageAsset
}
