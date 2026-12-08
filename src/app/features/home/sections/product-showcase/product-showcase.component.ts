import { CurrencyPipe } from '@angular/common'
import { ChangeDetectionStrategy, Component, Input, ViewChild, inject, signal } from '@angular/core'
import type { Product } from '../../../../core/models/home.model'
import { BudgetFilterService } from '../../../../shared/services/budget-filter.service'
import { ProductCardComponent } from '../../../../shared/components/product-card/product-card.component'
import { QuickViewModalComponent } from '../../../../shared/components/quick-view-modal/quick-view-modal.component'
import { SectionHeadingComponent } from '../../../../shared/components/section-heading/section-heading.component'

@Component({
  selector: 'odop-product-showcase',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.odop-new-arrivals]': "sectionId === 'new-arrivals'",
  },
  imports: [CurrencyPipe, SectionHeadingComponent, ProductCardComponent, QuickViewModalComponent],
  template: `
    <section
      class="odop-section odop-container"
      [id]="sectionId"
      [attr.aria-labelledby]="headingId"
    >
      <div class="odop-showcase-header">
        <odop-section-heading
          [headingId]="headingId"
          [title]="title"
          [accent]="accent"
          [description]="description"
        />
      </div>

      @if (sectionId === 'new-arrivals' && budgetFilter.maxPrice() !== null) {
        <div class="odop-budget-filter-state" role="status">
          <span>
            Showing arrivals under
            {{ budgetFilter.maxPrice() | currency: 'INR' : 'symbol' : '1.0-0' : 'en-IN' }}
          </span>
          <button type="button" (click)="clearBudgetFilter()">Clear price filter</button>
        </div>
      }

      <div class="odop-product-grid">
        @if (filteredProducts.length > 0) {
          @for (item of filteredProducts; track item.id) {
            <odop-product-card
              [product]="item"
              (quickView)="openQuickView($event)"
              (addToBag)="notifyBag($event)"
            />
          }
        } @else {
          <p class="odop-budget-empty-state" role="status">
            No new arrivals are currently listed under
            {{ budgetFilter.maxPrice() | currency: 'INR' : 'symbol' : '1.0-0' : 'en-IN' }}.
          </p>
        }
      </div>

      @if (bagToast(); as message) {
        <p class="odop-bag-toast" role="status" aria-live="polite">{{ message }}</p>
      }
    </section>

    <odop-quick-view-modal #qvModal (addToBag)="notifyBag($event)" />
  `,
})
export class ProductShowcaseComponent {
  @Input({ required: true }) sectionId!: string
  @Input({ required: true }) headingId!: string
  @Input({ required: true }) title!: string
  @Input() accent = ''
  @Input() description = ''
  @Input({ required: true }) products!: readonly Product[]

  readonly budgetFilter = inject(BudgetFilterService)
  @ViewChild('qvModal') private qvModal?: QuickViewModalComponent

  readonly bagToast = signal('')

  get filteredProducts(): readonly Product[] {
    const maxPrice = this.sectionId === 'new-arrivals' ? this.budgetFilter.maxPrice() : null
    return maxPrice === null ? this.products : this.products.filter(product => product.price < maxPrice)
  }

  clearBudgetFilter(): void {
    this.budgetFilter.clear()
  }

  openQuickView(product: Product) {
    this.qvModal?.open(product)
  }

  notifyBag(product: Product) {
    this.bagToast.set(`${product.title} added to your preview bag.`)
    window.setTimeout(() => this.bagToast.set(''), 2600)
  }
}
