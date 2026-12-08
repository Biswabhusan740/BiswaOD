import { CurrencyPipe } from '@angular/common'
import { ChangeDetectionStrategy, Component, ViewChild, computed, inject, signal } from '@angular/core'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { ActivatedRoute, RouterLink } from '@angular/router'
import type { Product, ProductFacetKey } from '../../core/models/home.model'
import { BEST_SELLER_PRODUCTS, MENS_WEAR_PRODUCTS, NEW_ARRIVAL_PRODUCTS } from '../../core/data/home.data'
import { CATEGORY_FILTERS, type CatalogFilterDefinition } from '../../core/data/taxonomy.data'
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component'
import { QuickViewModalComponent } from '../../shared/components/quick-view-modal/quick-view-modal.component'

const CATALOG = [...BEST_SELLER_PRODUCTS, ...NEW_ARRIVAL_PRODUCTS, ...MENS_WEAR_PRODUCTS]
const PRICE_BANDS = [
  { value: 'under-2000', label: 'Under ₹2,000' },
  { value: '2000-5000', label: '₹2,000–₹5,000' },
  { value: 'over-5000', label: 'Above ₹5,000' },
]

@Component({
  selector: 'odop-product-listing-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CurrencyPipe, ProductCardComponent, QuickViewModalComponent, RouterLink],
  template: `
    <main class="odop-plp-page odop-container" aria-labelledby="listing-heading">
      <nav class="odop-breadcrumbs" aria-label="Breadcrumb">
        <a routerLink="/">Home</a>
        <span aria-hidden="true">/</span>
        <span>{{ categoryTitle() }}</span>
        @if (subcategory()) {
          <span aria-hidden="true">/</span>
          <span>{{ subcategoryTitle() }}</span>
        }
      </nav>

      <header class="odop-plp-heading">
        <h1 id="listing-heading">{{ subcategoryTitle() || categoryTitle() }}</h1>
        <p>Discover thoughtfully made pieces from Odisha’s weavers, artisans and craft communities.</p>
      </header>

      <nav class="odop-listing-tabs" aria-label="Shop categories">
        <a routerLink="/shop/clothing" [class.is-active]="routeCategory() === 'clothing'">Clothing</a>
        <a routerLink="/shop/handicrafts" [class.is-active]="routeCategory() === 'handicrafts'">Handicrafts</a>
        <a routerLink="/shop/home-furnishing" [class.is-active]="routeCategory() === 'home-furnishing'">Home &amp; Living</a>
      </nav>

      <div class="odop-plp-layout">
        <aside class="odop-plp-filters" aria-label="Product filters">
          <div class="odop-filter-heading">
            <h2>Filters</h2>
            <button type="button" (click)="clearFilters()">Clear all</button>
          </div>

          <label class="odop-filter-control">
            <span>Price</span>
            <select [value]="priceBand()" (change)="setPriceBand($event)">
              <option value="">All prices</option>
              @for (band of priceBands; track band.value) {
                <option [value]="band.value">{{ band.label }}</option>
              }
            </select>
          </label>

          @for (filter of activeFilters(); track filter.id) {
            @if (optionsFor(filter).length > 0) {
              <label class="odop-filter-control">
                <span>{{ filter.label }}</span>
                <select [value]="selectedFilters()[filter.id] || ''" (change)="setFilter(filter, $event)">
                  <option value="">All {{ filter.label.toLowerCase() }}</option>
                  @for (option of optionsFor(filter); track option) {
                    <option [value]="option">{{ option }}</option>
                  }
                </select>
              </label>
            }
          }
        </aside>

        <section class="odop-plp-results" aria-live="polite">
          <div class="odop-plp-toolbar">
            <p><strong>{{ filteredProducts().length }}</strong> pieces to explore</p>
            <label>
              <span>Sort by</span>
              <select [value]="sortOrder()" (change)="setSortOrder($event)">
                <option value="recommended">Recommended</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </label>
          </div>

          @if (filteredProducts().length > 0) {
            <div class="odop-product-grid odop-plp-grid">
              @for (product of filteredProducts(); track product.id) {
                <odop-product-card
                  [product]="product"
                  (quickView)="openQuickView($event)"
                  (addToBag)="notifyBag($event)"
                />
              }
            </div>
          } @else {
            <div class="odop-plp-empty">
              <h2>No pieces in this edit just yet.</h2>
              <p>Try another speciality or browse the full category while our artisans prepare more.</p>
              <a class="odop-gold-btn" [routerLink]="categoryHref()">Explore {{ categoryTitle() }}</a>
            </div>
          }
        </section>
      </div>

      @if (bagMessage(); as message) {
        <p class="odop-bag-toast" role="status" aria-live="polite">{{ message }}</p>
      }
    </main>

    <odop-quick-view-modal #qvModal (addToBag)="notifyBag($event)" />
  `,
})
export class ProductListingPageComponent {
  private readonly route = inject(ActivatedRoute)
  private readonly categorySlug = signal('clothing')
  readonly subcategory = signal('')
  readonly selectedFilters = signal<Partial<Record<CatalogFilterDefinition['id'], string>>>({})
  readonly priceBand = signal('')
  readonly sortOrder = signal('recommended')
  readonly bagMessage = signal('')
  readonly priceBands = PRICE_BANDS
  @ViewChild('qvModal') private qvModal?: QuickViewModalComponent
  private bagTimer?: number

  readonly routeCategory = computed(() => this.categorySlug())
  readonly categoryTitle = computed(() => {
    const category = this.categorySlug()
    if (category === 'handicrafts') return 'Handicrafts'
    if (category === 'home-furnishing') return 'Home & Living'
    return 'Clothing & Textiles'
  })
  readonly subcategoryTitle = computed(() => {
    const subcategory = this.subcategory()
    if (subcategory === 'mens-clothing') return 'Men & Boys'
    if (subcategory === 'womens-clothing') return "Women's Wear"
    return subcategory.split('-').map(word => `${word[0]?.toUpperCase() ?? ''}${word.slice(1)}`).join(' ')
  })
  readonly activeFilters = computed(() => CATEGORY_FILTERS[this.categorySlug() === 'handicrafts' ? 'handicrafts' : 'clothing'])

  private readonly baseProducts = computed(() => {
    const category = this.categorySlug()
    return CATALOG.filter(product => {
      if (category === 'home-furnishing') return product.tags?.includes('home-furnishing')
      return product.category === (category === 'handicrafts' ? 'handicrafts' : 'clothing')
    }).filter(product => !this.subcategory() || product.tags?.includes(this.subcategory()))
  })

  readonly filteredProducts = computed(() => {
    const selected = this.selectedFilters()
    const filtered = this.baseProducts().filter(product => {
      const priceBand = this.priceBand()
      if (priceBand === 'under-2000' && product.price >= 2000) return false
      if (priceBand === '2000-5000' && (product.price < 2000 || product.price > 5000)) return false
      if (priceBand === 'over-5000' && product.price <= 5000) return false

      for (const [key, value] of Object.entries(selected)) {
        if (!value) continue
        if (key === 'district' && product.district !== value) return false
        if (key === 'giTag' && (value === 'GI verified') !== Boolean(product.giVerified)) return false
        if (key !== 'district' && key !== 'giTag' && product.facets?.[key as ProductFacetKey] !== value) return false
      }
      return true
    })

    if (this.sortOrder() === 'price-low') return filtered.sort((a, b) => a.price - b.price)
    if (this.sortOrder() === 'price-high') return filtered.sort((a, b) => b.price - a.price)
    return filtered
  })

  constructor() {
    this.route.paramMap.pipe(takeUntilDestroyed()).subscribe(params => {
      this.categorySlug.set(params.get('category') ?? 'home-furnishing')
      this.subcategory.set(params.get('subcategory') ?? '')
      this.clearFilters()
    })
  }

  categoryHref(): string {
    return this.categorySlug() === 'home-furnishing' ? '/shop/home-furnishing' : `/shop/${this.categorySlug()}`
  }

  optionsFor(filter: CatalogFilterDefinition): string[] {
    if (filter.id === 'giTag') {
      return this.baseProducts().some(product => product.giVerified) ? ['GI verified', 'Not GI tagged'] : []
    }
    const values = this.baseProducts()
      .map(product => filter.id === 'district' ? product.district : product.facets?.[filter.id as ProductFacetKey])
      .filter((value): value is string => Boolean(value))
    return [...new Set(values)].sort((a, b) => a.localeCompare(b))
  }

  setFilter(filter: CatalogFilterDefinition, event: Event): void {
    const value = (event.target as HTMLSelectElement).value
    this.selectedFilters.update(filters => ({ ...filters, [filter.id]: value }))
  }

  setPriceBand(event: Event): void {
    this.priceBand.set((event.target as HTMLSelectElement).value)
  }

  setSortOrder(event: Event): void {
    this.sortOrder.set((event.target as HTMLSelectElement).value)
  }

  clearFilters(): void {
    this.selectedFilters.set({})
    this.priceBand.set('')
  }

  openQuickView(product: Product): void {
    this.qvModal?.open(product)
  }

  notifyBag(product: Product): void {
    this.bagMessage.set(`${product.title} added to your preview bag.`)
    if (this.bagTimer !== undefined) window.clearTimeout(this.bagTimer)
    this.bagTimer = window.setTimeout(() => this.bagMessage.set(''), 2600)
  }
}
