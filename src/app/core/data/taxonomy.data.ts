import type { ImageAsset, ProductFacetKey } from '../models/home.model'

export interface TaxonomyLink {
  label: string
  href: string
  fragment?: string
}

export interface MegaMenuColumn {
  title: string
  links: readonly TaxonomyLink[]
}

export interface MegaMenuData {
  title: string
  exploreHref: string
  exploreFragment?: string
  columns: readonly MegaMenuColumn[]
  editorial: {
    title: string
    cta: string
    href: string
    image: ImageAsset
  }
}

export type MegaMenuKey = 'all' | 'clothing' | 'handicrafts'
export type VisualCategoryId =
  | 'sarees'
  | 'mens-wear'
  | 'womens-wear'
  | 'fabrics-stoles'
  | 'handicrafts'
  | 'traditional-art'
  | 'home-furnishing'
  | 'jewellery'

export interface VisualCategoryData {
  id: VisualCategoryId
  label: string
  href: string
  department: 'clothing' | 'handicrafts' | 'home-living'
  image: ImageAsset
  imagePosition?: string
}

export const VISUAL_CATEGORIES = {
  sarees: {
    id: 'sarees',
    label: 'Sarees',
    href: '/shop/clothing/handloom-sarees',
    department: 'clothing',
    image: {
      src: '/images/ikat.webp',
      alt: 'Close view of a traditional Sambalpuri ikat weave',
      width: 512,
      height: 512,
    },
  },
  'mens-wear': {
    id: 'mens-wear',
    label: 'Men & Boys',
    href: '/shop/clothing/mens-clothing',
    department: 'clothing',
    imagePosition: '72% 45%',
    image: {
      src: '/images/hero/slide-artisans.webp',
      alt: 'Odisha textile artisan wearing traditional handloom clothing',
      width: 1376,
      height: 768,
    },
  },
  'womens-wear': {
    id: 'womens-wear',
    label: "Women's Wear",
    href: '/shop/clothing/womens-clothing',
    department: 'clothing',
    imagePosition: 'center 28%',
    image: {
      src: '/images/loom-mobile.webp',
      alt: 'Traditional handloom clothing in a rich Odisha weave',
      width: 630,
      height: 768,
    },
  },
  'fabrics-stoles': {
    id: 'fabrics-stoles',
    label: 'Fabrics & Stoles',
    href: '/shop/clothing/handloom-fabrics',
    department: 'clothing',
    image: {
      src: '/images/hero/sambalpuri-fabric.webp',
      alt: 'A richly patterned Sambalpuri handloom textile',
      width: 896,
      height: 1200,
    },
  },
  handicrafts: {
    id: 'handicrafts',
    label: 'Handicrafts',
    href: '/shop/handicrafts',
    department: 'handicrafts',
    imagePosition: '64% 50%',
    image: {
      src: '/images/hero/slide-handicrafts.webp',
      alt: 'Handcrafted Odisha décor arranged in a warm artisan setting',
      width: 1376,
      height: 768,
    },
  },
  'traditional-art': {
    id: 'traditional-art',
    label: 'Traditional Art',
    href: '/shop/handicrafts/palm-leaf-art',
    department: 'handicrafts',
    image: {
      src: '/images/pattachitra.webp',
      alt: 'Traditional Odisha Pattachitra artwork',
      width: 512,
      height: 512,
    },
  },
  'home-furnishing': {
    id: 'home-furnishing',
    label: 'Home Furnishing',
    href: '/shop/home-furnishing',
    department: 'home-living',
    image: {
      src: '/images/terracotta.webp',
      alt: 'Handmade terracotta home décor from Odisha',
      width: 512,
      height: 512,
    },
  },
  jewellery: {
    id: 'jewellery',
    label: 'Jewellery',
    href: '/shop/handicrafts/jewellery',
    department: 'handicrafts',
    imagePosition: 'center top',
    image: {
      src: '/images/hero/primary-model.webp',
      alt: 'Model wearing handcrafted jhumka earrings and traditional bangles with a Sambalpuri saree',
      width: 768,
      height: 1024,
    },
  },
} as const satisfies Record<VisualCategoryId, VisualCategoryData>

export const VISUAL_CATEGORY_LIST = Object.values(VISUAL_CATEGORIES)

const visualCategoryLink = (id: VisualCategoryId): TaxonomyLink => ({
  label: VISUAL_CATEGORIES[id].label,
  href: VISUAL_CATEGORIES[id].href,
})

const visualCategoryLinksFor = (department: VisualCategoryData['department']): TaxonomyLink[] =>
  VISUAL_CATEGORY_LIST.filter(category => category.department === department).map(({ label, href }) => ({ label, href }))

export const MEGA_MENUS: Readonly<Record<'clothing' | 'handicrafts', MegaMenuData>> = {
  clothing: {
    title: 'Clothing & Textiles',
    exploreHref: '/shop/clothing',
    columns: [
      {
        title: 'Heritage Sarees',
        links: [
          visualCategoryLink('sarees'),
          { label: 'Odisha Handloom Sarees', href: '/shop/clothing/handloom-sarees' },
          { label: 'Sambalpuri Sarees', href: '/shop/clothing/sambalpuri' },
          { label: 'Bomkai Sarees', href: '/shop/clothing/bomkai' },
          { label: 'Berhampuri Patta Sarees', href: '/shop/clothing/berhampuri-patta' },
        ],
      },
      {
        title: 'Fabrics & Weaves',
        links: [
          { label: 'Kotpad Textiles', href: '/shop/clothing/kotpad' },
          { label: 'Khandua Textiles', href: '/shop/clothing/khandua' },
          { label: 'Pasapalli Textiles', href: '/shop/clothing/pasapalli' },
          { label: 'Ikat Products', href: '/shop/clothing/ikat-products' },
          { label: 'Handloom Fabrics', href: '/shop/clothing/handloom-fabrics' },
          visualCategoryLink('fabrics-stoles'),
          { label: 'Dress Materials', href: '/shop/clothing/dress-materials' },
        ],
      },
      {
        title: 'Traditional Clothing',
        links: [
          visualCategoryLink('mens-wear'),
          visualCategoryLink('womens-wear'),
          { label: 'Dupattas & Stoles', href: '/shop/clothing/dupattas-stoles' },
          { label: 'All Traditional Clothing', href: '/shop/clothing/traditional-clothing' },
        ],
      },
      {
        title: 'Home Furnishing',
        links: [
          visualCategoryLink('home-furnishing'),
          { label: 'Bed Sheets', href: '/shop/home-furnishing/bed-sheets' },
          { label: 'Curtains', href: '/shop/home-furnishing/curtains' },
          { label: 'Towels', href: '/shop/home-furnishing/towels' },
          { label: 'Cushion Covers', href: '/shop/home-furnishing/cushion-covers' },
        ],
      },
    ],
    editorial: {
      title: 'Woven with Tradition.',
      cta: 'Explore Sambalpuri',
      href: '/shop/clothing/sambalpuri',
      image: {
        src: '/images/hero/sambalpuri-fabric.webp',
        alt: 'A richly patterned Sambalpuri handloom textile',
        width: 896,
        height: 1200,
      },
    },
  },
  handicrafts: {
    title: 'Handicrafts',
    exploreHref: '/shop/handicrafts',
    columns: [
      {
        title: 'Art & Heritage',
        links: [
          visualCategoryLink('traditional-art'),
          { label: 'Tribal Art', href: '/shop/handicrafts/tribal-art' },
          { label: 'Palm Leaf Art', href: '/shop/handicrafts/palm-leaf-art' },
          { label: 'Other Odisha Artisan Products', href: '/shop/handicrafts/other-artisan-products' },
        ],
      },
      {
        title: 'Decorative Crafts',
        links: [
          { label: 'Stone Craft', href: '/shop/handicrafts/stone-craft' },
          { label: 'Wood Craft', href: '/shop/handicrafts/wood-craft' },
          { label: 'Metal Craft', href: '/shop/handicrafts/metal-craft' },
          { label: 'Terracotta Products', href: '/shop/handicrafts/terracotta' },
        ],
      },
      {
        title: 'Natural Crafts',
        links: [
          { label: 'Bamboo Products', href: '/shop/handicrafts/bamboo-cane' },
          { label: 'Cane Products', href: '/shop/handicrafts/bamboo-cane' },
        ],
      },
      {
        title: 'Jewellery & Accessories',
        links: [visualCategoryLink('jewellery')],
      },
    ],
    editorial: {
      title: 'Crafted by Hand. Treasured for Life.',
      cta: 'Discover Handicrafts',
      href: '/shop/handicrafts',
      image: {
        src: '/images/pattachitra.webp',
        alt: 'An artisan painting traditional Pattachitra artwork',
        width: 512,
        height: 512,
      },
    },
  },
}

export const CATEGORY_MENUS: Readonly<Record<MegaMenuKey, MegaMenuData>> = {
  all: {
    title: 'All Categories',
    exploreHref: '/',
    exploreFragment: 'crafts',
    columns: [
      { title: 'Clothing & Textiles', links: visualCategoryLinksFor('clothing') },
      { title: 'Handicrafts', links: visualCategoryLinksFor('handicrafts') },
      { title: 'Home & Living', links: visualCategoryLinksFor('home-living') },
      {
        title: 'Discover',
        links: [
          { label: 'Collections', href: '/', fragment: 'collections' },
          { label: 'Offers', href: '/', fragment: 'offers' },
        ],
      },
    ],
    editorial: {
      title: 'Crafted by Hand. Treasured for Life.',
      cta: 'Discover Handicrafts',
      href: '/shop/handicrafts',
      image: {
        src: '/images/pattachitra.webp',
        alt: 'Traditional Odisha Pattachitra artwork',
        width: 512,
        height: 512,
      },
    },
  },
  clothing: MEGA_MENUS.clothing,
  handicrafts: MEGA_MENUS.handicrafts,
}

export interface CatalogFilterDefinition {
  id: ProductFacetKey | 'district' | 'giTag'
  label: string
}

export const CATEGORY_FILTERS: Readonly<Record<'clothing' | 'handicrafts', readonly CatalogFilterDefinition[]>> = {
  clothing: [
    { id: 'fabric', label: 'Fabric' },
    { id: 'technique', label: 'Weaving Technique' },
    { id: 'colour', label: 'Colour' },
    { id: 'size', label: 'Size' },
    { id: 'pattern', label: 'Pattern' },
    { id: 'occasion', label: 'Occasion' },
    { id: 'district', label: 'District' },
    { id: 'giTag', label: 'GI Tag' },
  ],
  handicrafts: [
    { id: 'material', label: 'Material' },
    { id: 'technique', label: 'Craft Technique' },
    { id: 'colour', label: 'Colour' },
    { id: 'dimensions', label: 'Dimensions' },
    { id: 'district', label: 'District' },
    { id: 'giTag', label: 'GI Tag' },
  ],
}
