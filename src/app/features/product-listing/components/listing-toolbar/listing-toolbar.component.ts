import { ChangeDetectionStrategy, Component, inject } from '@angular/core'
import { AlignJustify, Grid3x3, LucideAngularModule, SlidersHorizontal } from 'lucide-angular'
import { ProductListingService } from '../../services/product-listing.service'
import type { SortOption } from '../../models/plp.model'

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'recommended', label: 'Recommended' },
  { value: 'newest', label: 'New Arrivals' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'discount', label: 'Best Discount' },
]

@Component({
  selector: 'odop-listing-toolbar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideAngularModule],
  template: `
    <div class="plp-toolbar" role="toolbar" aria-label="Product listing controls">
      <!-- Left: count + mobile filter -->
      <div class="plp-toolbar-left">
        <button
          type="button"
          class="plp-mobile-filter-btn"
          aria-label="Open filters"
          (click)="svc.openMobileFilter()"
        >
          <lucide-icon [img]="SlidersHorizontal" [size]="17" [strokeWidth]="1.75" aria-hidden="true" />
          <span>Filters</span>
          @if (svc.activeFilterCount() > 0) {
            <span class="plp-toolbar-filter-count">{{ svc.activeFilterCount() }}</span>
          }
        </button>

        <p class="plp-product-count" aria-live="polite" aria-atomic="true">
          <strong>{{ svc.totalCount() }}</strong>
          <span> product{{ svc.totalCount() !== 1 ? 's' : '' }} found</span>
        </p>
      </div>

      <!-- Center: quick filter pills -->
      <div class="plp-toolbar-pills" role="group" aria-label="Quick filters">
        @for (pill of quickPills; track pill) {
          <button
            type="button"
            class="plp-quick-pill"
            [class.is-active]="activeQuickPill === pill"
            (click)="selectQuickPill(pill)">
            {{ pill }}
          </button>
        }
      </div>

      <!-- Right: sort + view toggle -->
      <div class="plp-toolbar-right">
        <!-- Mobile sort button -->
        <button
          type="button"
          class="plp-mobile-sort-btn"
          aria-label="Sort products"
          (click)="svc.openMobileSort()"
        >
          <span>{{ currentSortLabel() }}</span>
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true" class="plp-sort-chevron"><path d="m4 6 4 4 4-4" /></svg>
        </button>

        <!-- Desktop sort select -->
        <label class="plp-sort-wrap">
          <span class="sr-only">Sort by</span>
          <select
            class="plp-sort-select"
            [value]="svc.sort()"
            (change)="onSortChange($event)"
            aria-label="Sort products by"
          >
            @for (opt of sortOptions; track opt.value) {
              <option [value]="opt.value">{{ opt.label }}</option>
            }
          </select>
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true" class="plp-select-chevron"><path d="m4 6 4 4 4-4" /></svg>
        </label>

        <!-- View mode toggle (desktop) -->
        <div class="plp-view-toggle" role="group" aria-label="Product view mode">
          <button
            type="button"
            class="plp-view-btn"
            [class.is-active]="svc.viewMode() === 'grid'"
            [attr.aria-pressed]="svc.viewMode() === 'grid'"
            aria-label="Grid view"
            (click)="svc.setViewMode('grid')"
          >
            <lucide-icon [img]="Grid3x3" [size]="17" [strokeWidth]="1.75" aria-hidden="true" />
          </button>
          <button
            type="button"
            class="plp-view-btn"
            [class.is-active]="svc.viewMode() === 'list'"
            [attr.aria-pressed]="svc.viewMode() === 'list'"
            aria-label="List view"
            (click)="svc.setViewMode('list')"
          >
            <lucide-icon [img]="AlignJustify" [size]="17" [strokeWidth]="1.75" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  `,
})
export class ListingToolbarComponent {
  readonly svc = inject(ProductListingService)
  readonly sortOptions = SORT_OPTIONS
  readonly quickPills = ['All Sarees', 'Under ₹999', 'Pure Silk', 'Handwoven', 'GI Tagged']
  activeQuickPill = 'All Sarees'

  selectQuickPill(pill: string): void {
    this.activeQuickPill = pill
    this.svc.clearFilters()
    if (pill === 'Under ₹999') {
      this.svc.setFilter('priceMax', 999)
    } else if (pill === 'GI Tagged') {
      this.svc.setFilter('giVerified', true)
    } else if (pill !== 'All Sarees') {
      this.svc.setSearchQuery(pill)
    }
  }
  readonly SlidersHorizontal = SlidersHorizontal
  readonly Grid3x3 = Grid3x3
  readonly AlignJustify = AlignJustify

  currentSortLabel() {
    return SORT_OPTIONS.find(o => o.value === this.svc.sort())?.label ?? 'Sort'
  }

  onSortChange(event: Event) {
    this.svc.setSort((event.target as HTMLSelectElement).value as SortOption)
  }
}
