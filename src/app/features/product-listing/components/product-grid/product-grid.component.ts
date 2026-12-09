import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core'
import type { PlpProduct } from '../../models/plp.model'
import { PlpProductCardComponent } from '../plp-product-card/plp-product-card.component'
import { ProductSkeletonComponent } from '../product-skeleton/product-skeleton.component'

@Component({
  selector: 'odop-product-grid',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PlpProductCardComponent, ProductSkeletonComponent],
  template: `
    <div
      class="plp-product-grid"
      [class.is-list-view]="listView"
      [class.is-loading]="loading"
      role="list"
      aria-label="Products"
      aria-live="polite"
      aria-busy="{{ loading }}"
    >
      @if (loading) {
        @for (s of skeletons; track s) {
          <odop-product-skeleton role="listitem" />
        }
      } @else {
        @for (product of products; track product.id) {
          <odop-plp-product-card
            role="listitem"
            [product]="product"
            [listView]="listView"
            (quickView)="quickView.emit($event)"
            (addToBag)="addToBag.emit($event)"
          />
        }
      }
    </div>
  `,
})
export class ProductGridComponent {
  @Input({ required: true }) products!: readonly PlpProduct[]
  @Input() loading = false
  @Input() listView = false
  @Output() readonly quickView = new EventEmitter<PlpProduct>()
  @Output() readonly addToBag = new EventEmitter<PlpProduct>()

  readonly skeletons = Array.from({ length: 12 })
}
