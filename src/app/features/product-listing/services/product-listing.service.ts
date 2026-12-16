import { Injectable, computed, signal } from '@angular/core'
import type { PlpFilters, PlpProduct, SortOption } from '../models/plp.model'
import { EMPTY_FILTERS, type PlpState } from '../models/plp.model'
import { PLP_CATALOG } from './plp-catalog.data'

export const PAGE_SIZE = 24

@Injectable({ providedIn: 'root' })
export class ProductListingService {
  private readonly _state = signal<PlpState>({
    filters: { ...EMPTY_FILTERS },
    sort: 'recommended',
    page: 1,
    pageSize: PAGE_SIZE,
    viewMode: 'grid',
    sidebarOpen: true,
    mobileFilterOpen: false,
    mobileSortOpen: false,
    loading: false,
  })

  readonly state = this._state.asReadonly()

  // ── Derived signals ──────────────────────────────────────────────────────
  readonly filters = computed(() => this._state().filters)
  readonly sort = computed(() => this._state().sort)
  readonly page = computed(() => this._state().page)
  readonly viewMode = computed(() => this._state().viewMode)
  readonly sidebarOpen = computed(() => this._state().sidebarOpen)
  readonly mobileFilterOpen = computed(() => this._state().mobileFilterOpen)
  readonly mobileSortOpen = computed(() => this._state().mobileSortOpen)
  readonly loading = computed(() => this._state().loading)

  // ── Filtered + sorted catalog ──────────────────────────────────────────────
  readonly filteredCatalog = computed(() => {
    const f = this._state().filters
    const sort = this._state().sort
    const category = this._categorySlug()
    const searchQuery = this._searchQuery().trim().toLowerCase()

    let products = PLP_CATALOG.filter(p => {
      // Category filter from route
      if (category && category !== 'all') {
        const catMap: Record<string, string> = {
          clothing: 'clothing',
          handicrafts: 'handicrafts',
          'home-furnishing': 'home-living',
          'home-living': 'home-living',
          jewellery: 'jewellery',
        }
        const mapped = catMap[category]
        if (mapped && p.category !== mapped) return false
      }

      // Subcategory filter
      const sub = this._subcategorySlug()
      if (sub && p.subcategory !== sub && !p.tags.includes(sub)) return false

      // Price filter
      if (f.priceMin !== null && p.price < f.priceMin) return false
      if (f.priceMax !== null && p.price > f.priceMax) return false

      // District
      if (f.districts.length > 0 && !f.districts.includes(p.district)) return false

      // Material
      if (f.materials.length > 0 && p.material && !f.materials.includes(p.material)) return false

      // Craft
      if (f.crafts.length > 0 && p.craft && !f.crafts.includes(p.craft)) return false

      // Colour
      if (f.colours.length > 0 && p.colour && !f.colours.includes(p.colour)) return false

      // GI verified
      if (f.giVerified === true && !p.giVerified) return false

      // Seller verified
      if (f.sellerVerified === true && !p.sellerVerified) return false

      // Rating
      if (f.rating !== null && p.rating < f.rating) return false

      // In stock
      if (f.inStockOnly && !p.inStock) return false

      // Discount
      if (f.discountOnly && !p.discountPercent) return false

      // Occasion
      if (f.occasions.length > 0 && p.occasion && !f.occasions.includes(p.occasion)) return false

      if (searchQuery) {
        const searchableText = [
          p.title,
          p.category,
          p.subcategory,
          p.district,
          p.sellerName,
          p.material,
          p.craft,
          p.colour,
          p.occasion,
          p.pattern,
          p.fabric,
          p.description,
          ...(p.tags ?? []),
          p.giVerified ? 'GI tagged' : '',
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase()
        if (!searchQuery.split(/\s+/).every(term => searchableText.includes(term))) return false
      }

      return true
    })

    // Sort
    switch (sort) {
      case 'price-low': products = [...products].sort((a, b) => a.price - b.price); break
      case 'price-high': products = [...products].sort((a, b) => b.price - a.price); break
      case 'rating': products = [...products].sort((a, b) => b.rating - a.rating); break
      case 'newest': products = [...products].filter(p => p.isNew).concat(products.filter(p => !p.isNew)); break
      case 'discount': products = [...products].sort((a, b) => (b.discountPercent ?? 0) - (a.discountPercent ?? 0)); break
      default: break // recommended order
    }

    return products
  })

  readonly totalCount = computed(() => this.filteredCatalog().length)
  readonly totalPages = computed(() => Math.ceil(this.totalCount() / PAGE_SIZE))

  readonly pagedProducts = computed(() => {
    const p = this._state().page
    const size = this._state().pageSize
    return this.filteredCatalog().slice((p - 1) * size, p * size)
  })

  readonly activeFilterCount = computed(() => {
    const f = this._state().filters
    let count = 0
    if (f.priceMin !== null || f.priceMax !== null) count++
    count += f.districts.length
    count += f.materials.length
    count += f.crafts.length
    count += f.colours.length
    count += f.occasions.length
    if (f.giVerified) count++
    if (f.sellerVerified) count++
    if (f.rating) count++
    if (f.inStockOnly) count++
    if (f.discountOnly) count++
    return count
  })

  // ── Route context ─────────────────────────────────────────────────────────
  private readonly _categorySlug = signal('')
  private readonly _subcategorySlug = signal('')
  private readonly _searchQuery = signal('')

  setRouteContext(category: string, subcategory: string): void {
    this._categorySlug.set(category)
    this._subcategorySlug.set(subcategory)
    this._searchQuery.set('')
    this.resetPage()
  }

  setSearchQuery(query: string): void {
    this._searchQuery.set(query.trim())
    this.resetPage()
  }

  // ── Filter mutations ───────────────────────────────────────────────────────
  setFilter<K extends keyof PlpFilters>(key: K, value: PlpFilters[K]): void {
    this._state.update(s => ({ ...s, filters: { ...s.filters, [key]: value }, page: 1 }))
  }

  toggleArrayFilter(key: 'districts' | 'materials' | 'crafts' | 'colours' | 'occasions', value: string): void {
    this._state.update(s => {
      const arr = s.filters[key]
      const next = arr.includes(value) ? arr.filter(v => v !== value) : [...arr, value]
      return { ...s, filters: { ...s.filters, [key]: next }, page: 1 }
    })
  }

  clearFilters(): void {
    this._state.update(s => ({ ...s, filters: { ...EMPTY_FILTERS }, page: 1 }))
    this._searchQuery.set('')
  }

  setSort(sort: SortOption): void {
    this._state.update(s => ({ ...s, sort, page: 1 }))
  }

  setPage(page: number): void {
    this._state.update(s => ({ ...s, page }))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  resetPage(): void {
    this._state.update(s => ({ ...s, page: 1 }))
  }

  toggleSidebar(): void {
    this._state.update(s => ({ ...s, sidebarOpen: !s.sidebarOpen }))
  }

  openMobileFilter(): void {
    this._state.update(s => ({ ...s, mobileFilterOpen: true, mobileSortOpen: false }))
    document.body.style.overflow = 'hidden'
  }

  closeMobileFilter(): void {
    this._state.update(s => ({ ...s, mobileFilterOpen: false }))
    document.body.style.overflow = ''
  }

  openMobileSort(): void {
    this._state.update(s => ({ ...s, mobileSortOpen: true, mobileFilterOpen: false }))
    document.body.style.overflow = 'hidden'
  }

  closeMobileSort(): void {
    this._state.update(s => ({ ...s, mobileSortOpen: false }))
    document.body.style.overflow = ''
  }

  setViewMode(mode: 'grid' | 'list'): void {
    this._state.update(s => ({ ...s, viewMode: mode }))
  }
}
