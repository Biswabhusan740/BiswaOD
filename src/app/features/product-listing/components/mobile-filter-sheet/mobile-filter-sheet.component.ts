import { ChangeDetectionStrategy, Component, inject } from '@angular/core'
import { X, LucideAngularModule } from 'lucide-angular'
import { ProductListingService } from '../../services/product-listing.service'
import { FilterSidebarComponent } from '../filter-sidebar/filter-sidebar.component'

@Component({
  selector: 'odop-mobile-filter-sheet',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideAngularModule, FilterSidebarComponent],
  template: `
    @if (svc.mobileFilterOpen()) {
      <!-- Backdrop -->
      <div
        class="plp-sheet-backdrop"
        aria-hidden="true"
        (click)="svc.closeMobileFilter()"
      ></div>

      <!-- Sheet -->
      <div
        class="plp-filter-sheet"
        role="dialog"
        aria-modal="true"
        aria-label="Product filters"
      >
        <div class="plp-filter-sheet-header">
          <h2>Filters</h2>
          <button
            type="button"
            class="plp-sheet-close"
            aria-label="Close filters"
            (click)="svc.closeMobileFilter()"
          >
            <lucide-icon [img]="X" [size]="20" [strokeWidth]="1.75" aria-hidden="true" />
          </button>
        </div>

        <div class="plp-filter-sheet-body">
          <odop-filter-sidebar />
        </div>

        <div class="plp-filter-sheet-footer">
          <button type="button" class="plp-sheet-clear-btn" (click)="svc.clearFilters()">
            Clear All
          </button>
          <button
            type="button"
            class="plp-sheet-apply-btn"
            (click)="svc.closeMobileFilter()"
          >
            Show {{ svc.totalCount() }} Results
          </button>
        </div>
      </div>
    }
  `,
})
export class MobileFilterSheetComponent {
  readonly svc = inject(ProductListingService)
  readonly X = X
}
