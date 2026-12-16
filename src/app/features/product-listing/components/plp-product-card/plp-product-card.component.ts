import { CurrencyPipe } from '@angular/common'
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, inject, signal } from '@angular/core'
import { Router, RouterLink } from '@angular/router'
import { Heart, Eye, Star, LucideAngularModule } from 'lucide-angular'
import type { PlpProduct } from '../../models/plp.model'
import { RecentlyViewedService } from '../../../../shared/services/recently-viewed.service'

@Component({
  selector: 'odop-plp-product-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CurrencyPipe, LucideAngularModule, RouterLink],
  template: `
    <div class="product-card-shell">
      <article
        class="product-card-surface"
        [class.is-out-of-stock]="!product.inStock"
        [class.is-list-view]="listView"
        tabindex="0"
        role="link"
        [attr.aria-label]="product.title + ', ' + (product.price | currency:'INR':'symbol':'1.0-0')"
        (click)="openProduct()"
        (keydown.enter)="openProduct()"
      >
        <!-- Product Photograph + Top/Bottom Pills -->
        <div class="plp-card-media">
          <a
            [routerLink]="['/product', product.slug]"
            class="plp-card-image-link"
            tabindex="-1"
            (click)="recordView()"
          >
            <img
              class="plp-card-img"
              [src]="product.image"
              [alt]="product.imageAlt"
              loading="lazy"
              decoding="async"
            />
            @if (!product.inStock) {
              <div class="plp-card-oos-overlay" aria-label="Out of stock">
                <span>Out of Stock</span>
              </div>
            }
          </a>

          @if (calcDiscount() > 0) {
            <span class="plp-card-discount-pill">-{{ calcDiscount() }}%</span>
          }

          <div class="plp-card-top-actions">
            <button
              type="button"
              class="plp-card-circle-btn"
              [class.is-wishlisted]="wishlisted()"
              [attr.aria-pressed]="wishlisted()"
              [attr.aria-label]="wishlisted() ? 'Remove from Wishlist' : 'Add to Wishlist'"
              (click)="toggleWishlist($event)"
            >
              <lucide-icon [img]="Heart" [size]="18" [strokeWidth]="1.8" aria-hidden="true" />
            </button>
          </div>

          @if (product.giVerified) {
            <span class="plp-card-gi-overlay">GI VERIFIED</span>
          }
        </div>

        <!-- Product Information -->
        <div class="plp-card-body">
          <p class="plp-card-origin-line">{{ product.district }}, Odisha</p>
          <h3 class="plp-card-title">{{ product.title }}</h3>
          <p class="plp-card-spec">{{ product.material || 'Pure Silk' }} · Handwoven</p>
          <p class="plp-card-size">6.3 m · Includes blouse piece</p>

          <div class="plp-card-bottom-row">
            <div class="plp-card-price-row">
              <span class="plp-card-price">{{ product.price | currency:'INR':'symbol':'1.0-0' }}</span>
              @if (product.originalPrice && product.originalPrice > product.price) {
                <span class="plp-card-original-price">{{ product.originalPrice | currency:'INR':'symbol':'1.0-0' }}</span>
              }
            </div>

            @if (product.reviewCount > 0) {
              <div class="plp-card-rating" [attr.aria-label]="product.rating + ' out of 5, ' + product.reviewCount + ' reviews'">
                <lucide-icon [img]="Star" [size]="14" [strokeWidth]="1.75" aria-hidden="true" class="plp-card-star" />
                <span class="plp-card-rating-value">{{ product.rating }}</span>
                <span class="plp-card-review-count">({{ product.reviewCount }})</span>
              </div>
            }
          </div>
        </div>
      </article>
    </div>
  `,
})
export class PlpProductCardComponent {
  @Input({ required: true }) product!: PlpProduct
  @Input() listView = false
  @Output() readonly quickView = new EventEmitter<PlpProduct>()
  @Output() readonly addToBag = new EventEmitter<PlpProduct>()

  readonly Heart = Heart
  readonly Eye = Eye
  readonly Star = Star

  readonly wishlisted = signal(false)

  private readonly recentlyViewed = inject(RecentlyViewedService)
  private readonly router = inject(Router)

  calcDiscount(): number {
    if (!this.product.originalPrice || this.product.originalPrice <= this.product.price) {
      return this.product.discountPercent ?? 0
    }
    return Math.round(((this.product.originalPrice - this.product.price) / this.product.originalPrice) * 100)
  }

  toggleWishlist(event: Event): void {
    event.preventDefault()
    event.stopPropagation()
    this.wishlisted.update(v => !v)
  }

  openQuickView(event: Event): void {
    event.preventDefault()
    event.stopPropagation()
    this.quickView.emit(this.product)
  }

  openProduct(): void {
    this.recordView()
    this.router.navigate(['/product', this.product.slug])
  }

  recordView(): void {
    this.recentlyViewed.record(this.product.id)
  }
}
