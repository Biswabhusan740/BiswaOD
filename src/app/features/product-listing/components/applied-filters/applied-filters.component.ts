import { CurrencyPipe } from '@angular/common'
import { ChangeDetectionStrategy, Component, inject } from '@angular/core'
import { ProductListingService } from '../../services/product-listing.service'

@Component({
  selector: 'odop-applied-filters',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CurrencyPipe],
  template: `
    @if (svc.activeFilterCount() > 0) {
      <div class="plp-applied-filters" role="region" aria-label="Applied filters">
        <ul class="plp-applied-chips">
          <!-- Price chip -->
          @if (svc.filters().priceMin !== null || svc.filters().priceMax !== null) {
            <li>
              <span class="plp-chip">
                ₹{{ svc.filters().priceMin ?? 500 }} – ₹{{ svc.filters().priceMax ?? 15000 }}
                <button type="button" class="plp-chip-remove" aria-label="Remove price filter" (click)="clearPrice()">
                  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M2 2l8 8M10 2 2 10" /></svg>
                </button>
              </span>
            </li>
          }
          <!-- District chips -->
          @for (d of svc.filters().districts; track d) {
            <li>
              <span class="plp-chip">
                {{ d }}
                <button type="button" class="plp-chip-remove" [attr.aria-label]="'Remove ' + d + ' filter'" (click)="svc.toggleArrayFilter('districts', d)">
                  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M2 2l8 8M10 2 2 10" /></svg>
                </button>
              </span>
            </li>
          }
          <!-- Material chips -->
          @for (m of svc.filters().materials; track m) {
            <li>
              <span class="plp-chip">
                {{ m }}
                <button type="button" class="plp-chip-remove" [attr.aria-label]="'Remove ' + m + ' filter'" (click)="svc.toggleArrayFilter('materials', m)">
                  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M2 2l8 8M10 2 2 10" /></svg>
                </button>
              </span>
            </li>
          }
          <!-- Craft chips -->
          @for (c of svc.filters().crafts; track c) {
            <li>
              <span class="plp-chip">
                {{ c }}
                <button type="button" class="plp-chip-remove" [attr.aria-label]="'Remove ' + c + ' filter'" (click)="svc.toggleArrayFilter('crafts', c)">
                  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M2 2l8 8M10 2 2 10" /></svg>
                </button>
              </span>
            </li>
          }
          <!-- Colour chips -->
          @for (c of svc.filters().colours; track c) {
            <li>
              <span class="plp-chip">
                {{ c }}
                <button type="button" class="plp-chip-remove" [attr.aria-label]="'Remove ' + c + ' colour filter'" (click)="svc.toggleArrayFilter('colours', c)">
                  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M2 2l8 8M10 2 2 10" /></svg>
                </button>
              </span>
            </li>
          }
          <!-- GI verified -->
          @if (svc.filters().giVerified) {
            <li>
              <span class="plp-chip plp-chip--gi">
                GI Certified
                <button type="button" class="plp-chip-remove" aria-label="Remove GI certified filter" (click)="svc.setFilter('giVerified', null)">
                  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M2 2l8 8M10 2 2 10" /></svg>
                </button>
              </span>
            </li>
          }
          <!-- Rating -->
          @if (svc.filters().rating) {
            <li>
              <span class="plp-chip">
                {{ svc.filters().rating }}★ & above
                <button type="button" class="plp-chip-remove" aria-label="Remove rating filter" (click)="svc.setFilter('rating', null)">
                  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M2 2l8 8M10 2 2 10" /></svg>
                </button>
              </span>
            </li>
          }
          <!-- In stock -->
          @if (svc.filters().inStockOnly) {
            <li>
              <span class="plp-chip">
                In Stock
                <button type="button" class="plp-chip-remove" aria-label="Remove in stock filter" (click)="svc.setFilter('inStockOnly', false)">
                  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M2 2l8 8M10 2 2 10" /></svg>
                </button>
              </span>
            </li>
          }
          <!-- Discount -->
          @if (svc.filters().discountOnly) {
            <li>
              <span class="plp-chip">
                On Sale
                <button type="button" class="plp-chip-remove" aria-label="Remove sale filter" (click)="svc.setFilter('discountOnly', false)">
                  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M2 2l8 8M10 2 2 10" /></svg>
                </button>
              </span>
            </li>
          }
        </ul>
        <button type="button" class="plp-clear-all-btn" (click)="svc.clearFilters()">Clear all</button>
      </div>
    }
  `,
})
export class AppliedFiltersComponent {
  readonly svc = inject(ProductListingService)

  clearPrice() {
    this.svc.setFilter('priceMin', null)
    this.svc.setFilter('priceMax', null)
  }
}
