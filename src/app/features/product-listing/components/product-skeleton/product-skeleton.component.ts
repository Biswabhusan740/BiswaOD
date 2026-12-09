import { ChangeDetectionStrategy, Component } from '@angular/core'

@Component({
  selector: 'odop-product-skeleton',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="plp-skeleton-card" aria-hidden="true">
      <div class="plp-skeleton-image"></div>
      <div class="plp-skeleton-body">
        <div class="plp-skeleton-line plp-skeleton-origin"></div>
        <div class="plp-skeleton-line plp-skeleton-title"></div>
        <div class="plp-skeleton-line plp-skeleton-title-short"></div>
        <div class="plp-skeleton-line plp-skeleton-seller"></div>
        <div class="plp-skeleton-line plp-skeleton-rating"></div>
        <div class="plp-skeleton-line plp-skeleton-price"></div>
        <div class="plp-skeleton-btn"></div>
      </div>
    </div>
  `,
})
export class ProductSkeletonComponent {}
