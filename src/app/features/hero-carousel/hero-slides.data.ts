import type { HeroSlide } from './hero-slide.model'

const heroBase = `${import.meta.env.BASE_URL}images/hero/`

export const HERO_SLIDES: readonly HeroSlide[] = [
  {
    id: 'sambalpuri-edit',
    indexLabel: '01',
    chapterLabel: 'The Sambalpuri Edit',
    layout: 'composite-campaign',
    displayTitle: 'SAREE',
    headline: 'Every Thread',
    headlineAccent: 'Tells a Story.',
    description:
      'Discover the timeless beauty of Odisha’s handwoven traditions, crafted with care and celebrated across generations.',
    primaryCta: {
      label: 'Explore Clothing',
      href: '#clothing',
    },
    secondaryCta: {
      label: 'Discover the Craft',
      href: '#crafts',
    },
    backgroundColor: '#480A0D',
    backgroundImage: {
      src: `${heroBase}saree-campaign.webp`,
      alt: 'Deep maroon studio backdrop',
      width: 1024,
      height: 576,
    },
    primaryModelImage: {
      src: `${heroBase}saree-campaign.webp`,
      alt: 'ODOP Odisha luxury editorial campaign featuring two women draped in cream handwoven Odisha sarees with crimson floral borders',
      width: 1024,
      height: 576,
    },
  },
  {
    id: 'art-of-craft',
    indexLabel: '02',
    chapterLabel: 'The Art of Craft',
    layout: 'editorial-still',
    displayTitle: 'CRAFT',
    headline: 'Shaped by Hand.',
    headlineAccent: 'Treasured for Life.',
    description:
      'Explore painted Pattachitra scrolls, lost-wax Dhokra brass and terracotta shaped through generations of quiet mastery.',
    primaryCta: {
      label: 'Explore Handicrafts',
      href: '#handicrafts',
    },
    secondaryCta: {
      label: 'Discover the Craft',
      href: '#handicraft-showcase',
    },
    backgroundColor: '#290608',
    backgroundImage: {
      src: `${heroBase}craft-products.webp`,
      alt: 'Deep burgundy studio backdrop',
      width: 512,
      height: 512,
    },
    primaryModelImage: {
      src: `${heroBase}craft-products.webp`,
      alt: 'Hands painting detailed figures and borders on a traditional Pattachitra scroll',
      width: 512,
      height: 512,
    },
    decorativeImage: {
      src: `${heroBase}sambalpuri-fabric.webp`,
      alt: 'Sambalpuri woven accent',
      width: 896,
      height: 1200,
    },
  },
  {
    id: 'heritage-collection',
    indexLabel: '03',
    chapterLabel: 'The Heritage Collection',
    layout: 'editorial-still',
    displayTitle: 'HERITAGE',
    headline: 'A Legacy Woven',
    headlineAccent: 'Through Generations.',
    description:
      'From tie-dyed Sambalpuri bandha to natural-dyed Kotpad weaves, every motif carries the signature of its district.',
    primaryCta: {
      label: 'Discover Collections',
      href: '#crafts',
    },
    secondaryCta: {
      label: 'Explore Heritage',
      href: '#sambalpuri-editorial',
    },
    backgroundColor: '#480A0D',
    backgroundImage: {
      src: `${heroBase}heritage-ikat.webp`,
      alt: 'Deep heritage maroon backdrop',
      width: 512,
      height: 512,
    },
    primaryModelImage: {
      src: `${heroBase}heritage-ikat.webp`,
      alt: 'Deep red and ochre geometric motifs woven into traditional Odisha ikat cloth',
      width: 512,
      height: 512,
    },
    decorativeImage: {
      src: `${heroBase}sambalpuri-fabric.webp`,
      alt: 'Sambalpuri ikat detail',
      width: 896,
      height: 1200,
    },
  },
  {
    id: 'the-makers',
    indexLabel: '04',
    chapterLabel: 'The Makers',
    layout: 'editorial-still',
    displayTitle: 'ARTISANS',
    headline: 'Extraordinary Creations.',
    headlineAccent: 'Extraordinary People.',
    description:
      'Meet the master weavers and craftspeople across Odisha whose patience, skill and rhythm keep living traditions alive.',
    primaryCta: {
      label: 'Meet Our Artisans',
      href: '#artisans',
    },
    secondaryCta: {
      label: 'Read Our Story',
      href: '#our-story',
    },
    backgroundColor: '#290608',
    backgroundImage: {
      src: `${heroBase}artisan-portrait.webp`,
      alt: 'Deep oxblood studio backdrop',
      width: 512,
      height: 512,
    },
    primaryModelImage: {
      src: `${heroBase}artisan-portrait.webp`,
      alt: 'A weaver working at a wooden handloom in a shaded Odisha workshop',
      width: 512,
      height: 512,
    },
  },
]
