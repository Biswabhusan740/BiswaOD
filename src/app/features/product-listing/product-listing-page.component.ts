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

      <!-- Category Hero Banner -->
      <odop-category-banner [banner]="banner()" />

      <!-- Subcategory Navigation -->
      @if (subcategories().length > 0) {
        <div class="plp-subcategory-wrap odop-container">
          <odop-subcategory-navigation [subcategories]="subcategories()" />
        </div>
      }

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

          <!-- Toolbar -->
          <odop-listing-toolbar />

          <!-- Applied filter chips -->
          <odop-applied-filters />

          <!-- Product count range info -->
          @if (svc.totalCount() > 0) {
            <div class="plp-results-header">
              <button
                type="button"
                class="plp-sidebar-toggle-btn"
                [attr.aria-expanded]="svc.sidebarOpen()"
                [attr.aria-label]="svc.sidebarOpen() ? 'Hide filters' : 'Show filters'"
                (click)="svc.toggleSidebar()"
              >
                <lucide-icon [img]="SlidersHorizontal" [size]="16" [strokeWidth]="1.75" aria-hidden="true" />
                <span>{{ svc.sidebarOpen() ? 'Hide Filters' : 'Show Filters' }}</span>
              </button>
            </div>
          }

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
    this.route.paramMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(params => {
      const category = params.get('category') ?? 'all'
      const subcategory = params.get('subcategory') ?? ''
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
