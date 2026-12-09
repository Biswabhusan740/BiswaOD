// ── PLP Models ────────────────────────────────────────────────────────────────

export type PlpCategory = 'clothing' | 'handicrafts' | 'home-living' | 'jewellery'

export type SortOption = 'recommended' | 'price-low' | 'price-high' | 'rating' | 'newest' | 'discount'

export interface PlpBreadcrumb {
  label: string
  href?: string
}

export interface PlpCategoryBanner {
  title: string
  subtitle: string
  description: string
  image: string
  imageAlt: string
  accentColor?: string
}

export interface PlpSubcategory {
  id: string
  label: string
  href: string
  image: string
  imageAlt: string
  count?: number
}

export interface PlpProduct {
  id: string
  title: string
  slug: string
  category: PlpCategory
  subcategory?: string
  district: string
  sellerName: string
  sellerVerified: boolean
  price: number
  originalPrice?: number
  discountPercent?: number
  rating: number
  reviewCount: number
  inStock: boolean
  isNew?: boolean
  isBestseller?: boolean
  giVerified?: boolean
  previewOnly?: boolean
  tags: string[]
  material?: string
  craft?: string
  colour?: string
  occasion?: string
  pattern?: string
  fabric?: string
  image: string
  imageAlt: string
  hoverImage?: string
  description: string
  deliveryDays?: number
}

export interface PriceRange {
  min: number
  max: number
}

export interface PlpFilters {
  priceMin: number | null
  priceMax: number | null
  categories: string[]
  districts: string[]
  materials: string[]
  colours: string[]
  crafts: string[]
  giVerified: boolean | null
  sellerVerified: boolean | null
  rating: number | null
  inStockOnly: boolean
  discountOnly: boolean
  occasions: string[]
}

export const EMPTY_FILTERS: PlpFilters = {
  priceMin: null,
  priceMax: null,
  categories: [],
  districts: [],
  materials: [],
  colours: [],
  crafts: [],
  giVerified: null,
  sellerVerified: null,
  rating: null,
  inStockOnly: false,
  discountOnly: false,
  occasions: [],
}

export interface AppliedFilterChip {
  key: keyof PlpFilters
  label: string
  value: string
}

export interface PlpState {
  filters: PlpFilters
  sort: SortOption
  page: number
  pageSize: number
  viewMode: 'grid' | 'list'
  sidebarOpen: boolean
  mobileFilterOpen: boolean
  mobileSortOpen: boolean
  loading: boolean
}
