import { ChangeDetectionStrategy, Component, DestroyRef, ViewChild, computed, inject, signal } from '@angular/core'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { ActivatedRoute, RouterLink } from '@angular/router'
import { X, LucideAngularModule, SlidersHorizontal } from 'lucide-angular'
import type { PlpProduct } from './models/plp.model'
import { CATEGORY_BANNERS, SUBCATEGORIES } from './services/plp-catalog.data'
import { ProductListingService, PAGE_SIZE } from './services/product-listing.service'
import { BreadcrumbComponent } from './components/breadcrumb/breadcrumb.component'
import { CategoryBannerComponent } from './components/category-banner/category-banner.component'
import { SubcategoryNavigationComponent } from './components/subcategory-navigation/subcategory-navigation.component'
import { FilterSidebarComponent } from './components/filter-sidebar/filter-sidebar.component'
import { AppliedFiltersComponent } from './components/applied-filters/applied-filters.component'
import { ListingToolbarComponent } from './components/listing-toolbar/listing-toolbar.component'
import { ProductGridComponent } from './components/product-grid/product-grid.component'
import { ProductQuickViewComponent } from './components/product-quick-view/product-quick-view.component'
import { PaginationComponent } from './components/pagination/pagination.component'
import { EmptyStateComponent } from './components/empty-state/empty-state.component'
import { MobileFilterSheetComponent } from './components/mobile-filter-sheet/mobile-filter-sheet.component'
import { combineLatest } from 'rxjs'

@Component({
  selector: 'odop-product-listing-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterLink,
    LucideAngularModule,
    BreadcrumbComponent,
    CategoryBannerComponent,
    SubcategoryNavigationComponent,
    FilterSidebarComponent,
    AppliedFiltersComponent,
    ListingToolbarComponent,
    ProductGridComponent,
    ProductQuickViewComponent,
    PaginationComponent,
    EmptyStateComponent,
    MobileFilterSheetComponent,
  ],
  template: `
    <main class="plp-page" id="plp-main" tabindex="-1">

      <!-- Breadcrumb -->
      <div class="plp-breadcrumb-wrap odop-container">
        <odop-plp-breadcrumb [crumbs]="breadcrumbs()" />
      </div>

      <!-- Saree Category Selector Strip -->
      <section class="plp-cat-strip-wrap odop-container" aria-label="Saree categories">
        <div class="plp-cat-strip">
          @for (cat of sareeCategories; track cat.label) {
            <button
              type="button"
              class="plp-cat-pill"
              [class.is-active]="selectedSareeCat() === cat.label"
              (click)="selectSareeCategory(cat.label)">
              <img [src]="cat.image" [alt]="cat.label" class="plp-cat-thumb" />
              <span class="plp-cat-label">{{ cat.label }}</span>
            </button>
          }
        </div>
      </section>

      <!-- Promotional Offer Showcase (Auto-Scrolling Glossy Carousel) -->
      <section class="plp-promo-wrap odop-container" aria-label="Featured saree offers">
        <div class="plp-promo-viewport">
          <div class="plp-promo-track">
            @for (pass of [0, 1]; track pass) {
              @for (b of promoBanners; track b.badge + pass) {
                <div class="plp-promo-banner" [class]="b.theme">
                  <div class="plp-promo-copy">
                    <span class="plp-promo-badge">{{ b.badge }}</span>
                    <h2 class="plp-promo-title">{{ b.title }}</h2>
                    <p class="plp-promo-sub">{{ b.sub }}</p>
                  </div>
                  <img [src]="b.image" [alt]="b.title" class="plp-promo-img" />
                </div>
              }
            }
          </div>
        </div>
      </section>

      <!-- Full-Width Catalogue Toolbar -->
      <div class="plp-toolbar-wrap odop-container">
        <odop-listing-toolbar />
        <odop-applied-filters />
      </div>

      <!-- Main layout: sidebar + products -->
      <div class="plp-layout odop-container">

        <!-- Desktop Filter Sidebar -->
        @if (svc.sidebarOpen()) {
          <div class="plp-sidebar-wrap">
            <odop-filter-sidebar />
          </div>
        }

        <!-- Right: products column -->
        <div class="plp-products-col" [class.sidebar-collapsed]="!svc.sidebarOpen()">

          <!-- Product Grid -->
          @if (svc.totalCount() > 0) {
            <odop-product-grid
              [products]="svc.pagedProducts()"
              [loading]="svc.loading()"
              [listView]="svc.viewMode() === 'list'"
              (quickView)="openQuickView($event)"
              (addToBag)="handleAddToBag($event)"
            />
          } @else if (!svc.loading()) {
            <odop-plp-empty-state
              [showClearFilters]="svc.activeFilterCount() > 0"
              (clearFilters)="svc.clearFilters()"
            />
          }

          <!-- Add to bag toast -->
          @if (bagToast()) {
            <div class="plp-bag-toast" role="status" aria-live="polite">{{ bagToast() }}</div>
          }

          <!-- Pagination -->
          @if (svc.totalCount() > PAGE_SIZE) {
            <odop-plp-pagination
              [currentPage]="svc.page()"
              [totalPages]="svc.totalPages()"
              [totalItems]="svc.totalCount()"
              [pageSize]="PAGE_SIZE"
              (pageChange)="svc.setPage($event)"
            />
          }
        </div>
      </div>

      <!-- Mobile Filter Bottom Sheet -->
      <odop-mobile-filter-sheet />

      <!-- Mobile Sort Bottom Sheet -->
      @if (svc.mobileSortOpen()) {
        <div class="plp-sheet-backdrop" aria-hidden="true" (click)="svc.closeMobileSort()"></div>
        <div class="plp-sort-sheet" role="dialog" aria-modal="true" aria-label="Sort products">
          <div class="plp-filter-sheet-header">
            <h2>Sort By</h2>
            <button type="button" class="plp-sheet-close" aria-label="Close sort" (click)="svc.closeMobileSort()">
              <lucide-icon [img]="X" [size]="20" [strokeWidth]="1.75" aria-hidden="true" />
            </button>
          </div>
          <ul class="plp-sort-sheet-list">
            @for (opt of sortOptions; track opt.value) {
              <li>
                <button
                  type="button"
                  class="plp-sort-sheet-option"
                  [class.is-selected]="svc.sort() === opt.value"
                  [attr.aria-pressed]="svc.sort() === opt.value"
                  (click)="svc.setSort(opt.value); svc.closeMobileSort()"
                >
                  {{ opt.label }}
                  @if (svc.sort() === opt.value) {
                    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" class="plp-sort-check"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" /></svg>
                  }
                </button>
              </li>
            }
          </ul>
        </div>
      }

      <!-- Quick View Dialog -->
      <odop-product-quick-view #qvDialog (addToBag)="handleAddToBag($event)" />
    </main>
  `,
})
export class ProductListingPageComponent {
  readonly svc = inject(ProductListingService)

  readonly selectedSareeCat = signal('All Sarees')
  readonly sareeCategories = [
    { label: 'All Sarees', image: '/images/ikat.webp' },
    { label: 'Sambalpuri', image: '/images/artisan-stage-weaving.jpg' },
    { label: 'Bomkai', image: '/images/artisan-stage-creation.jpg' },
    { label: 'Berhampuri Patta', image: '/images/pattachitra.webp' },
    { label: 'Khandua', image: '/images/artisan-stage-thread.jpg' },
    { label: 'Kotpad', image: '/images/ikat.webp' },
    { label: 'Pasapalli', image: '/images/artisan-stage-weaving.jpg' },
    { label: 'Ikat', image: '/images/ikat.webp' },
  ]

  readonly promoBanners = [
    { badge: 'ODOP FESTIVE SALE', title: 'Sarees Special', sub: 'Min. 30% Off', image: '/images/ikat.webp', theme: 'plp-promo-banner--indigo' },
    { badge: 'ODOP MEGA SALE', title: 'Flat 25% Off', sub: 'On GI-Tagged Sarees', image: '/images/artisan-stage-weaving.jpg', theme: 'plp-promo-banner--plum' },
    { badge: 'ODOP SEASON OFFER', title: 'Up to 40% Off', sub: 'On Traditional Silk Sarees', image: '/images/pattachitra.webp', theme: 'plp-promo-banner--emerald' },
    { badge: 'HANDLOOM HERITAGE', title: 'Sambalpuri Ikat', sub: 'Authentic Master Weaves', image: '/images/ikat.webp', theme: 'plp-promo-banner--burgundy' },
    { badge: 'ARTISAN DIRECT', title: 'Bomkai & Kotpad', sub: 'Extra 15% Festive Savings', image: '/images/artisan-stage-creation.jpg', theme: 'plp-promo-banner--bronze' },
    { badge: 'SILK SPECIAL', title: 'Khandua & Berhampuri', sub: 'Pure Mulberry Silk Drapes', image: '/images/artisan-stage-thread.jpg', theme: 'plp-promo-banner--royal' },
  ]

  selectSareeCategory(label: string): void {
    this.selectedSareeCat.set(label)
    this.svc.setSearchQuery(label === 'All Sarees' ? '' : label)
  }
  private readonly route = inject(ActivatedRoute)
  private readonly destroyRef = inject(DestroyRef)

  @ViewChild('qvDialog') private qvDialog?: ProductQuickViewComponent

  readonly PAGE_SIZE = PAGE_SIZE
  readonly bagToast = signal('')

  readonly X = X
  readonly SlidersHorizontal = SlidersHorizontal

  readonly sortOptions = [
    { value: 'recommended' as const, label: 'Recommended' },
    { value: 'newest' as const, label: 'New Arrivals' },
    { value: 'price-low' as const, label: 'Price: Low to High' },
    { value: 'price-high' as const, label: 'Price: High to Low' },
    { value: 'rating' as const, label: 'Top Rated' },
    { value: 'discount' as const, label: 'Best Discount' },
  ]

  private readonly _category = signal('')
  private readonly _subcategory = signal('')

  readonly banner = computed(() => {
    const cat = this._category()
    return CATEGORY_BANNERS[cat] ?? CATEGORY_BANNERS['default']
  })

  readonly subcategories = computed(() => {
    const cat = this._category()
    return SUBCATEGORIES[cat] ?? []
  })

  readonly breadcrumbs = computed(() => {
    const cat = this._category()
    const sub = this._subcategory()
    const crumbs: Array<{ label: string; href?: string }> = [
      { label: 'Home', href: '/' },
      { label: this.categoryLabel(cat), href: `/category/${cat}` },
    ]
    if (sub) {
      crumbs.push({ label: this.subcategoryLabel(sub) })
    }
    return crumbs
  })

  constructor() {
    combineLatest([this.route.paramMap, this.route.data])
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(([params, data]) => {
        const category = params.get('category') ?? data['category'] ?? 'all'
        const subcategory = params.get('subcategory') ?? data['subcategory'] ?? ''
        this._category.set(category)
        this._subcategory.set(subcategory)
        this.svc.setRouteContext(category, subcategory)
      })
  }

  openQuickView(product: PlpProduct) {
    this.qvDialog?.open(product)
  }

  handleAddToBag(product: PlpProduct) {
    this.bagToast.set(`${product.title} added to cart.`)
    window.setTimeout(() => this.bagToast.set(''), 2800)
  }

  private categoryLabel(cat: string): string {
    const labels: Record<string, string> = {
      clothing: 'Clothing & Textiles',
      handicrafts: 'Handicrafts',
      'home-furnishing': 'Home & Living',
      'home-living': 'Home & Living',
      jewellery: 'Jewellery',
    }
    return labels[cat] ?? 'All Products'
  }

  private subcategoryLabel(sub: string): string {
    return sub.split('-').map(w => w[0]?.toUpperCase() + w.slice(1)).join(' ')
  }
}
