export type ProductCategory = 'clothing' | 'handicrafts'

export interface ImageAsset {
  src: string
  alt: string
  width: number
  height: number
}

export type ProductFacetKey =
  | 'fabric'
  | 'technique'
  | 'colour'
  | 'size'
  | 'pattern'
  | 'occasion'
  | 'material'
  | 'dimensions'

export interface CollectionItem {
  id: string
  title: string
  description: string
  productCountLabel: string
  ctaLabel: string
  href: string
  featured?: boolean
  image: ImageAsset
}

export interface FestivalCampaign {
  id: string
  title: string
  theme: string
  description: string
  href: string
  image: ImageAsset
  imagePosition?: string
  offerLabel?: string
}

export interface CampaignBannerData {
  id: string
  headline: string
  description: string
  discountLabel?: string
  applicableCollection: string
  ctaLabel: string
  href: string
  image: ImageAsset
}

export interface Product {
  id: string
  title: string
  category: ProductCategory
  district: string
  sellerName: string
  price: number
  originalPrice?: number
  discountPercent?: number
  rating: number
  reviewCount: number
  inStock: boolean
  isNew?: boolean
  giVerified?: boolean
  previewOnly?: boolean
  tags?: readonly string[]
  facets?: Partial<Record<ProductFacetKey, string>>
  image: ImageAsset
  hoverImage?: ImageAsset
  description: string
}

export interface BudgetTier {
  id: string
  label: string
  maxPrice: number
  subtitle: string
  href: string
  image: ImageAsset
  imageClass: 'terracotta' | 'dhokra' | 'pattachitra' | 'saree'
}

export interface Seller {
  id: string
  name: string
  type: string
  district: string
  primaryCraft: string
  verified: boolean
  productCount: number
  image: ImageAsset
}

export interface ArtisanProfile {
  name: string
  stages: readonly { number: string; label: string; detail: string; image: ImageAsset }[]
}

export interface Article {
  id: string
  category: string
  title: string
  description: string
  readingTime: string
  featured?: boolean
  story: string
  image: ImageAsset
}

export interface Testimonial {
  id: string
  customerName: string
  productPurchased: string
  rating: number
  reviewText: string
  verifiedPurchase: boolean
}
