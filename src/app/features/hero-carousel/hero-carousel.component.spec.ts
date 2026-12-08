import type { HeroSlide } from './hero-slide.model'
import { HERO_SLIDES } from './hero-slides.data'

export function verifyHeroSlides(slides: readonly HeroSlide[] = HERO_SLIDES): boolean {
  return slides.length === 4 && slides.every(s => Boolean(s.id && s.displayTitle && s.primaryCta.label))
}
