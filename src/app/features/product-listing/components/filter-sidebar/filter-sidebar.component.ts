import { ChangeDetectionStrategy, Component, inject } from '@angular/core'
import { ProductListingService } from '../../services/product-listing.service'
import { FilterGroupComponent } from '../filter-group/filter-group.component'
import {
  COLOURS, CRAFTS, DISTRICTS, FABRICS, MATERIALS, OCCASIONS, PRICE_RANGE,
} from '../../services/plp-catalog.data'

@Component({
  selector: 'odop-filter-sidebar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FilterGroupComponent],
  template: `
    <aside class="plp-filter-sidebar" aria-label="Product filters">
      <div class="plp-filter-header">
        <h2 class="plp-filter-title">Filters</h2>
        @if (svc.activeFilterCount() > 0) {
          <button type="button" class="plp-filter-clear-all" (click)="svc.clearFilters()">
            Clear all ({{ svc.activeFilterCount() }})
          </button>
        }
      </div>

      <!-- Price Range -->
      <odop-filter-group label="Price Range" groupId="price" [defaultOpen]="true" [activeCount]="priceActive()">
        <div class="plp-price-range-wrap">
          <div class="plp-price-inputs">
            <label>
              <span class="sr-only">Minimum price</span>
              <span class="plp-price-prefix">₹</span>
              <input
                type="number"
                class="plp-price-input"
                [value]="svc.filters().priceMin ?? priceMin"
                [min]="priceMin"
                [max]="priceMax"
                placeholder="{{ priceMin }}"
                (change)="setPriceMin($event)"
              />
            </label>
            <span class="plp-price-dash" aria-hidden="true">—</span>
            <label>
              <span class="sr-only">Maximum price</span>
              <span class="plp-price-prefix">₹</span>
              <input
                type="number"
                class="plp-price-input"
                [value]="svc.filters().priceMax ?? priceMax"
                [min]="priceMin"
                [max]="priceMax"
                placeholder="{{ priceMax }}"
                (change)="setPriceMax($event)"
              />
            </label>
          </div>
          <div class="plp-price-track-wrap" aria-hidden="true">
            <div class="plp-price-track">
              <div
                class="plp-price-fill"
                [style.left.%]="priceMinPercent()"
                [style.right.%]="100 - priceMaxPercent()"
              ></div>
            </div>
          </div>
        </div>
      </odop-filter-group>

      <!-- Districts -->
      <odop-filter-group label="District" groupId="district" [defaultOpen]="true" [activeCount]="svc.filters().districts.length">
        <ul class="plp-checkbox-list">
          @for (district of districts; track district) {
            <li>
              <label class="plp-checkbox-label">
                <input
                  type="checkbox"
                  class="plp-checkbox"
                  [checked]="svc.filters().districts.includes(district)"
                  (change)="svc.toggleArrayFilter('districts', district)"
                />
                <span>{{ district }}</span>
              </label>
            </li>
          }
        </ul>
      </odop-filter-group>

      <!-- Materials (handicrafts) -->
      @if (materials.length > 0) {
        <odop-filter-group label="Material" groupId="material" [defaultOpen]="false" [activeCount]="svc.filters().materials.length">
          <ul class="plp-checkbox-list">
            @for (mat of materials; track mat) {
              <li>
                <label class="plp-checkbox-label">
                  <input
                    type="checkbox"
                    class="plp-checkbox"
                    [checked]="svc.filters().materials.includes(mat)"
                    (change)="svc.toggleArrayFilter('materials', mat)"
                  />
                  <span>{{ mat }}</span>
                </label>
              </li>
            }
          </ul>
        </odop-filter-group>
      }

      <!-- Craft Techniques -->
      <odop-filter-group label="Craft Technique" groupId="craft" [defaultOpen]="false" [activeCount]="svc.filters().crafts.length">
        <ul class="plp-checkbox-list">
          @for (craft of crafts; track craft) {
            <li>
              <label class="plp-checkbox-label">
                <input
                  type="checkbox"
                  class="plp-checkbox"
                  [checked]="svc.filters().crafts.includes(craft)"
                  (change)="svc.toggleArrayFilter('crafts', craft)"
                />
                <span>{{ craft }}</span>
              </label>
            </li>
          }
        </ul>
      </odop-filter-group>

      <!-- Colour -->
      <odop-filter-group label="Colour" groupId="colour" [defaultOpen]="false" [activeCount]="svc.filters().colours.length">
        <div class="plp-colour-swatches">
          @for (colour of colours; track colour) {
            <button
              type="button"
              class="plp-colour-swatch"
              [class.is-selected]="svc.filters().colours.includes(colour)"
              [style.background]="colourMap[colour] ?? '#ccc'"
              [attr.aria-pressed]="svc.filters().colours.includes(colour)"
              [attr.aria-label]="colour"
              [title]="colour"
              (click)="svc.toggleArrayFilter('colours', colour)"
            ></button>
          }
        </div>
        <div class="plp-colour-labels">
          @for (colour of colours; track colour) {
            @if (svc.filters().colours.includes(colour)) {
              <span class="plp-colour-label-chip">{{ colour }}</span>
            }
          }
        </div>
      </odop-filter-group>

      <!-- Occasion -->
      <odop-filter-group label="Occasion" groupId="occasion" [defaultOpen]="false" [activeCount]="svc.filters().occasions.length">
        <ul class="plp-checkbox-list">
          @for (occ of occasions; track occ) {
            <li>
              <label class="plp-checkbox-label">
                <input
                  type="checkbox"
                  class="plp-checkbox"
                  [checked]="svc.filters().occasions.includes(occ)"
                  (change)="svc.toggleArrayFilter('occasions', occ)"
                />
                <span>{{ occ }}</span>
              </label>
            </li>
          }
        </ul>
      </odop-filter-group>

      <!-- Customer Rating -->
      <odop-filter-group label="Customer Rating" groupId="rating" [defaultOpen]="false" [activeCount]="svc.filters().rating ? 1 : 0">
        <ul class="plp-rating-list">
          @for (r of [4, 3, 2]; track r) {
            <li>
              <label class="plp-checkbox-label">
                <input
                  type="radio"
                  name="rating-filter"
                  class="plp-checkbox"
                  [checked]="svc.filters().rating === r"
                  (change)="svc.setFilter('rating', r)"
                />
                <span class="plp-rating-stars" [attr.aria-label]="r + ' stars and above'">
                  @for (s of starArray(r); track s) {
                    <svg viewBox="0 0 16 16" fill="currentColor" class="plp-star-icon" aria-hidden="true">
                      <path d="M8 1l1.9 3.8 4.2.6-3 2.9.7 4.2L8 10.5l-3.8 2 .7-4.2-3-2.9 4.2-.6z" />
                    </svg>
                  }
                  <span>& above</span>
                </span>
              </label>
            </li>
          }
          @if (svc.filters().rating !== null) {
            <li>
              <button type="button" class="plp-filter-clear-inline" (click)="svc.setFilter('rating', null)">
                Clear rating
              </button>
            </li>
          }
        </ul>
      </odop-filter-group>

      <!-- Certifications & Availability -->
      <odop-filter-group label="Availability & Quality" groupId="avail" [defaultOpen]="false" [activeCount]="availCount()">
        <ul class="plp-checkbox-list">
          <li>
            <label class="plp-checkbox-label">
              <input
                type="checkbox"
                class="plp-checkbox"
                [checked]="svc.filters().giVerified === true"
                (change)="svc.setFilter('giVerified', svc.filters().giVerified ? null : true)"
              />
              <span>GI Certified Products</span>
            </label>
          </li>
          <li>
            <label class="plp-checkbox-label">
              <input
                type="checkbox"
                class="plp-checkbox"
                [checked]="svc.filters().sellerVerified === true"
                (change)="svc.setFilter('sellerVerified', svc.filters().sellerVerified ? null : true)"
              />
              <span>Verified Sellers Only</span>
            </label>
          </li>
          <li>
            <label class="plp-checkbox-label">
              <input
                type="checkbox"
                class="plp-checkbox"
                [checked]="svc.filters().inStockOnly"
                (change)="svc.setFilter('inStockOnly', !svc.filters().inStockOnly)"
              />
              <span>In Stock Only</span>
            </label>
          </li>
          <li>
            <label class="plp-checkbox-label">
              <input
                type="checkbox"
                class="plp-checkbox"
                [checked]="svc.filters().discountOnly"
                (change)="svc.setFilter('discountOnly', !svc.filters().discountOnly)"
              />
              <span>On Sale</span>
            </label>
          </li>
        </ul>
      </odop-filter-group>
    </aside>
  `,
})
export class FilterSidebarComponent {
  readonly svc = inject(ProductListingService)

  readonly priceMin = PRICE_RANGE.min
  readonly priceMax = PRICE_RANGE.max

  readonly districts = DISTRICTS
  readonly materials = MATERIALS
  readonly crafts = CRAFTS
  readonly colours = COLOURS
  readonly fabrics = FABRICS
  readonly occasions = OCCASIONS

  readonly colourMap: Record<string, string> = {
    'Crimson': '#dc143c',
    'Maroon': '#800020',
    'Saffron': '#f4a800',
    'Gold': '#d4a017',
    'Black': '#1a1a1a',
    'White': '#f5f5f0',
    'Navy': '#1b2a4a',
    'Earthy': '#8b6355',
    'Earth red': '#c94c33',
    'Multicolour': 'linear-gradient(135deg, #e94c3d, #f39c12, #2ecc71, #3498db)',
    'Natural': '#d4c5a9',
    'Terracotta': '#c05a3a',
    'Antique gold': '#c8a84b',
    'Bronze': '#a67c52',
    'Silver': '#c0c0c0',
    'Sandstone': '#c8a97e',
  }

  priceActive() {
    const f = this.svc.filters()
    return (f.priceMin !== null || f.priceMax !== null) ? 1 : 0
  }

  priceMinPercent() {
    const f = this.svc.filters()
    const val = f.priceMin ?? this.priceMin
    return ((val - this.priceMin) / (this.priceMax - this.priceMin)) * 100
  }

  priceMaxPercent() {
    const f = this.svc.filters()
    const val = f.priceMax ?? this.priceMax
    return ((val - this.priceMin) / (this.priceMax - this.priceMin)) * 100
  }

  availCount() {
    const f = this.svc.filters()
    return (f.giVerified ? 1 : 0) + (f.sellerVerified ? 1 : 0) + (f.inStockOnly ? 1 : 0) + (f.discountOnly ? 1 : 0)
  }

  starArray(count: number): number[] {
    return Array.from({ length: count }, (_, i) => i)
  }

  setPriceMin(event: Event) {
    const val = Number((event.target as HTMLInputElement).value)
    this.svc.setFilter('priceMin', val || null)
  }

  setPriceMax(event: Event) {
    const val = Number((event.target as HTMLInputElement).value)
    this.svc.setFilter('priceMax', val || null)
  }
}
