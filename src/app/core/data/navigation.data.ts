export interface NavLinkItem {
  label: string
  route: string
  queryParams?: Record<string, string | number>
  accent?: boolean
  badgeLabel?: string
}

export interface PriorityCampaign {
  id: string
  label: string
  route: string
  queryParams?: Record<string, string | number>
  badgeLabel?: string
  startDate: string
  endDate: string
  priority: number
  active: boolean
}

export interface DrawerCategory {
  id: string
  label: string
  route: string
  subcategories: NavLinkItem[]
}

export const PRIMARY_NAV_ITEMS: NavLinkItem[] = [
  { label: 'Men', route: '/men' },
  { label: 'Women', route: '/women' },
  { label: 'Sarees', route: '/sarees' },
  { label: 'Handicrafts', route: '/handicrafts' },
  { label: 'Jewellery', route: '/jewellery' },
  { label: 'Home & Living', route: '/home-living' },
  { label: 'Odisha Specials', route: '/odisha-specials', accent: true },
  { label: 'Offers', route: '/offers', accent: true },
]

export const PRIORITY_CAMPAIGNS: PriorityCampaign[] = [
  {
    id: 'festive-specials',
    label: 'Festive Specials',
    route: '/odisha-specials',
    queryParams: { view: 'festivals' },
    badgeLabel: 'SEASONAL',
    startDate: '2026-01-01',
    endDate: '2027-12-31',
    priority: 1,
    active: true,
  },
]

export function getActivePriorityCampaign(now = new Date()): PriorityCampaign | null {
  const today = now.toISOString().slice(0, 10)
  const eligible = PRIORITY_CAMPAIGNS.filter(
    c => c.active && c.startDate <= today && c.endDate >= today,
  ).sort((a, b) => a.priority - b.priority)
  return eligible[0] ?? null
}

export const DRAWER_DISCOVER_ITEMS: NavLinkItem[] = [
  { label: 'New Arrivals', route: '/products', queryParams: { sort: 'newest' }, badgeLabel: 'NEW' },
  { label: 'Trending Now', route: '/products', queryParams: { sort: 'trending' } },
  { label: 'Best Sellers', route: '/products', queryParams: { sort: 'bestsellers' } },
  { label: 'Shop by Occasion', route: '/odisha-specials', queryParams: { view: 'festivals' } },
]

export const DRAWER_CATEGORIES: DrawerCategory[] = [
  {
    id: 'men',
    label: 'Men',
    route: '/men',
    subcategories: [
      { label: 'Shop All Men', route: '/men' },
      { label: 'Kurtas', route: '/men', queryParams: { type: 'kurtas' } },
      { label: 'Shirts', route: '/men', queryParams: { type: 'shirts' } },
      { label: 'Dhotis', route: '/men', queryParams: { type: 'dhotis' } },
      { label: 'Ethnic Jackets', route: '/men', queryParams: { type: 'ethnic-jackets' } },
      { label: 'Handloom Fabrics', route: '/men', queryParams: { type: 'handloom-fabrics' } },
    ],
  },
  {
    id: 'women',
    label: 'Women',
    route: '/women',
    subcategories: [
      { label: 'Shop All Women', route: '/women' },
      { label: 'Sarees', route: '/sarees' },
      { label: 'Kurtis', route: '/women', queryParams: { type: 'kurtis' } },
      { label: 'Ethnic Sets', route: '/women', queryParams: { type: 'ethnic-sets' } },
      { label: 'Dupattas', route: '/women', queryParams: { type: 'dupattas' } },
      { label: 'Dress Materials', route: '/women', queryParams: { type: 'dress-materials' } },
      { label: 'Stoles', route: '/women', queryParams: { type: 'stoles' } },
    ],
  },
  {
    id: 'sarees',
    label: 'Sarees',
    route: '/sarees',
    subcategories: [
      { label: 'Shop All Sarees', route: '/sarees' },
      { label: 'Sambalpuri Sarees', route: '/sarees', queryParams: { type: 'sambalpuri' } },
      { label: 'Bomkai Sarees', route: '/sarees', queryParams: { type: 'bomkai' } },
      { label: 'Khandua Sarees', route: '/sarees', queryParams: { type: 'khandua' } },
      { label: 'Kotpad Sarees', route: '/sarees', queryParams: { type: 'kotpad' } },
      { label: 'Silk Sarees', route: '/sarees', queryParams: { material: 'silk' } },
      { label: 'Cotton Sarees', route: '/sarees', queryParams: { material: 'cotton' } },
    ],
  },
  {
    id: 'handicrafts',
    label: 'Handicrafts',
    route: '/handicrafts',
    subcategories: [
      { label: 'Shop All Handicrafts', route: '/handicrafts' },
      { label: 'Pattachitra', route: '/handicrafts', queryParams: { type: 'pattachitra' } },
      { label: 'Dhokra Crafts', route: '/handicrafts', queryParams: { type: 'dhokra' } },
      { label: 'Terracotta', route: '/handicrafts', queryParams: { type: 'terracotta' } },
      { label: 'Stone Carving', route: '/handicrafts', queryParams: { type: 'stone-carving' } },
      { label: 'Wood Carving', route: '/handicrafts', queryParams: { type: 'wood-carving' } },
      { label: 'Appliqué Work', route: '/handicrafts', queryParams: { type: 'applique' } },
    ],
  },
  {
    id: 'jewellery',
    label: 'Jewellery',
    route: '/jewellery',
    subcategories: [
      { label: 'Shop All Jewellery', route: '/jewellery' },
      { label: 'Silver Filigree', route: '/jewellery', queryParams: { type: 'silver-filigree' } },
      { label: 'Earrings', route: '/jewellery', queryParams: { type: 'earrings' } },
      { label: 'Necklaces', route: '/jewellery', queryParams: { type: 'necklaces' } },
      { label: 'Bangles', route: '/jewellery', queryParams: { type: 'bangles' } },
      { label: 'Rings', route: '/jewellery', queryParams: { type: 'rings' } },
      { label: 'Pendants', route: '/jewellery', queryParams: { type: 'pendants' } },
    ],
  },
  {
    id: 'home-living',
    label: 'Home & Living',
    route: '/home-living',
    subcategories: [
      { label: 'Shop All Home & Living', route: '/home-living' },
      { label: 'Bedsheets', route: '/home-living', queryParams: { type: 'bedsheets' } },
      { label: 'Cushion Covers', route: '/home-living', queryParams: { type: 'cushion-covers' } },
      { label: 'Wall Decor', route: '/home-living', queryParams: { type: 'wall-decor' } },
      { label: 'Table Linen', route: '/home-living', queryParams: { type: 'table-linen' } },
      { label: 'Decorative Items', route: '/home-living', queryParams: { type: 'decorative-items' } },
    ],
  },
  {
    id: 'accessories',
    label: 'Accessories',
    route: '/accessories',
    subcategories: [
      { label: 'Shop All Accessories', route: '/accessories' },
      { label: 'Bags', route: '/accessories', queryParams: { type: 'bags' } },
      { label: 'Wallets', route: '/accessories', queryParams: { type: 'wallets' } },
      { label: 'Scarves', route: '/accessories', queryParams: { type: 'scarves' } },
      { label: 'Handmade Accessories', route: '/accessories', queryParams: { type: 'handmade-accessories' } },
    ],
  },
]

export const DRAWER_EXPERIENCE_ODISHA_ITEMS: NavLinkItem[] = [
  { label: 'Shop by District', route: '/odisha-specials', queryParams: { view: 'districts' } },
  { label: 'GI Heritage Collection', route: '/odisha-specials', queryParams: { view: 'gi-heritage' } },
  { label: 'Meet the Artisans', route: '/odisha-specials', queryParams: { view: 'artisans' } },
  { label: 'Odisha Cultural Heritage', route: '/odisha-specials', queryParams: { view: 'cultural-heritage' } },
  { label: 'Festival Collections', route: '/odisha-specials', queryParams: { view: 'festivals' } },
  { label: 'Traditional Crafts', route: '/odisha-specials', queryParams: { view: 'crafts' } },
]

export const DRAWER_OFFERS_ITEMS: NavLinkItem[] = [
  { label: 'All Offers', route: '/offers' },
  { label: 'Under ₹499', route: '/offers', queryParams: { maxPrice: 499 } },
  { label: 'Under ₹999', route: '/offers', queryParams: { maxPrice: 999 } },
  { label: 'Under ₹1,999', route: '/offers', queryParams: { maxPrice: 1999 } },
  { label: 'Seasonal Deals', route: '/offers', queryParams: { deal: 'seasonal' } },
]

export const DRAWER_HELP_ITEMS: NavLinkItem[] = [
  { label: 'My Account', route: '/become-a-seller' },
  { label: 'My Orders', route: '/products' },
  { label: 'Customer Support', route: '/become-a-seller' },
]
