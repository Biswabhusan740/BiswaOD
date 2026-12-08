import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core'
import { BEST_SELLER_PRODUCTS, MENS_WEAR_PRODUCTS, NEW_ARRIVAL_PRODUCTS } from '../../../../core/data/home.data'
import { ProductShowcaseComponent } from '../product-showcase/product-showcase.component'
import { RecentlyViewedService } from '../../../../shared/services/recently-viewed.service'

const CATALOG = [...BEST_SELLER_PRODUCTS, ...NEW_ARRIVAL_PRODUCTS, ...MENS_WEAR_PRODUCTS]

@Component({
  selector: 'odop-recently-viewed',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ProductShowcaseComponent],
  template: `
    @if (products().length > 0) {
      <odop-product-showcase
        sectionId="recently-viewed"
        headingId="recently-viewed-heading"
        title="Recently"
        accent="Viewed."
        description="The pieces you opened during this visit."
        [products]="products()"
      />
    }
  `,
})
export class RecentlyViewedComponent {
  private readonly recentlyViewed = inject(RecentlyViewedService)
  readonly products = computed(() =>
    this.recentlyViewed.productIds().flatMap(id => {
      const product = CATALOG.find(item => item.id === id)
      return product ? [product] : []
    }),
  )
}
