import type {
  ArtisanDetail,
  BrandInfo,
  Chapter,
  CraftStory,
  District,
  HeritagePillar,
  NavItem,
  Photograph,
} from '../models/editorial.model'

const images = `${import.meta.env.BASE_URL}images/`

const photo = (name: string, alt: string): Photograph => ({
  src: `${images}${name}.webp`,
  alt,
  width: 512,
  height: 512,
})

export const ikat = photo('ikat', 'Deep red and ochre geometric motifs woven into folded cloth')
export const patta = photo('pattachitra', 'Hands painting detailed figures and borders on a traditional scroll')
export const weaver = photo('weaver', 'A weaver working at a wooden handloom in a shaded workshop')
export const clay = photo('terracotta', 'Terracotta vessels and metal figures in warm sunlight')

export const brand: BrandInfo = {
  name: 'ODOP',
  subtitle: 'ONE DISTRICT ONE PRODUCT',
  tagline: 'The living heritage of Odisha',
  announcements: [
    'A celebration of Odisha’s living heritage',
    'Discover the stories woven into Odisha',
    'Honouring the hands that keep traditions alive',
  ],
}

export const navigation: readonly NavItem[] = [
  { label: 'Crafts', link: '#crafts' },
  { label: 'Discover Odisha', link: '#crafts' },
  { label: 'Our Artisans', link: '#artisans' },
  { label: 'Our Story', link: '#our-story' },
]

export const heritagePillars: readonly HeritagePillar[] = [
  { text: 'ଓଡ଼ିଶାର କଳା ଓ ପରମ୍ପରା', lang: 'or' },
  { text: 'Rooted in Odisha' },
  { text: 'Made by Hand' },
  { text: 'Passed Through Generations' },
]

export const chapters: readonly Chapter[] = [
  {
    label: 'The Handloom Chapter',
    title: 'Every Thread',
    accent: 'Tells a Story.',
    description: 'The rhythm of the loom and the living tradition of Sambalpuri ikat.',
    image: {
      src: `${images}loom-hero.webp`,
      mobile: `${images}loom-mobile.webp`,
      alt: 'A woman in a plum ikat saree handling cloth beside a handloom',
      width: 1536,
      height: 1024,
    },
  },
  {
    label: 'The Handcraft Chapter',
    title: 'Made by Hand.',
    accent: 'Made to Last.',
    description: 'Explore the painted, shaped and sculpted traditions that carry the character of Odisha.',
    image: patta,
  },
  {
    label: 'The Makers Chapter',
    title: 'From Their Hands',
    accent: 'to Your Home.',
    description: 'Take a closer look at the knowledge, patience and care that go into keeping a craft alive.',
    image: weaver,
  },
]

export const craftStories: readonly CraftStory[] = [
  {
    id: 'clothing',
    title: 'Clothing',
    description: 'Timeless weaves. Contemporary elegance.',
    story:
      'In Odisha’s ikat tradition, known locally as bandha, artisans tie and dye the yarn before weaving. A pattern that first exists as marks on the yarn emerges on the loom, thread by thread. Across the state, weaving communities sustain distinct traditions including Sambalpuri ikat, Bomkai and Kotpad.',
    image: ikat,
  },
  {
    id: 'handicrafts',
    title: 'Handicrafts',
    description: 'Thoughtfully crafted. Beautifully preserved.',
    story:
      'Odisha’s craft traditions take many forms: the intricate borders of Pattachitra painting, the expressive shapes of lost-wax metal casting, and the quiet utility of terracotta. Each begins with a material and a set of techniques taught through practice.',
    image: patta,
  },
]

export const storyBandContent = {
  headingLine1: 'Behind Every Creation,',
  headingAccent: 'There Is a Story.',
  description:
    'From the rhythm of the handloom to the fine lines of a painted scroll, Odisha’s traditions live through the work of its artisans. A finished piece carries their choices: how to mix a pigment, tension a thread or shape clay by touch.',
  ctaLabel: 'Discover the people behind the craft',
  ctaHref: '#artisans',
  image: weaver,
} as const

export const districts: readonly District[] = [
  {
    name: 'Sambalpur',
    craft: 'Handloom & Ikat',
    description:
      'In western Odisha, dyers and weavers prepare patterned yarn in advance, then bring the design into focus on the loom.',
  },
  {
    name: 'Puri',
    craft: 'Pattachitra Art',
    description:
      'Traditional scroll painters around Puri, including in Raghurajpur, use carefully drawn borders and bold figures to tell devotional and folk stories.',
  },
  {
    name: 'Cuttack',
    craft: 'Silver Filigree',
    description:
      'Known locally as tarakasi, this practice uses fine silver wire shaped into delicate, lace-like arrangements.',
  },
  {
    name: 'Koraput',
    craft: 'Traditional Textiles',
    description:
      'Kotpad’s weaving tradition is known for natural hues, including reds and browns drawn from the roots of the aal tree.',
  },
  {
    name: 'Ganjam',
    craft: 'Silk Traditions',
    description:
      'In Berhampur, the district’s silk weaving traditions are recognised for distinctive borders and richly patterned cloth.',
  },
]

export const artisanSectionContent = {
  headingLine1: 'The Hands',
  headingAccent: 'Behind the Craft.',
  intro:
    'A craft is learned as much by watching as by doing. In workshops across Odisha, makers pass on skills that rarely fit into a written instruction.',
  caption: 'Studies in clay and metal / Concept imagery',
  image: clay,
  details: [
    {
      summary: 'At the loom',
      description:
        'Before the weaving begins, makers prepare the yarn, lay out the design and set the threads on the loom. Each stage affects the pattern and the feel of the finished cloth.',
    },
    {
      summary: 'At the workbench',
      description:
        'Whether shaping clay or preparing pigments, craftspeople learn to judge how a material responds to heat, pressure and time. That practical knowledge is part of the heritage they pass on.',
    },
  ] satisfies readonly ArtisanDetail[],
} as const
