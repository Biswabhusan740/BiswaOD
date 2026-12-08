import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core'
import { BEST_SELLER_PRODUCTS, MENS_WEAR_PRODUCTS, NEW_ARRIVAL_PRODUCTS } from '../../../../core/data/home.data'
import { ProductShowcaseComponent } from '../product-showcase/product-showcase.component'
import { RecentlyViewedService } from '../../../../shared/services/recently-viewed.service'

const CATALOG = [...BEST_SELLER_PRODUCTS, ...NEW_ARRIVAL_PRODUCTS, ...MENS_WEAR_PRODUCTS]

@Component({
  selector: 'odop-recommended-products',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ProductShowcaseComponent],
  template: `
    @if (products().length > 0) {
      <odop-product-showcase
        sectionId="recommended"
        headingId="recommended-heading"
        title="Selected for"
        accent="You."
        description="A few more pieces from the categories you explored during this visit."
        [products]="products()"
      />
    }
  `,
})
export class RecommendedProductsComponent {
  private readonly recentlyViewed = inject(RecentlyViewedService)
  readonly products = computed(() => {
    const viewedIds = this.recentlyViewed.productIds()
    const viewed = viewedIds.map(id => CATALOG.find(product => product.id === id)).filter(product => product !== undefined)
    if (viewed.length === 0) return []

    const categories = new Set(viewed.map(product => product.category))
    const viewedIdSet = new Set(viewedIds)
    return CATALOG.filter(product => categories.has(product.category) && !viewedIdSet.has(product.id)).slice(0, 4)
  })
}
