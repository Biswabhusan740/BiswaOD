import { CurrencyPipe } from '@angular/common'
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, inject, signal } from '@angular/core'
import { RouterLink } from '@angular/router'
import { Heart, Eye, ShoppingBag, Star, BadgeCheck, LucideAngularModule } from 'lucide-angular'
import type { PlpProduct } from '../../models/plp.model'
import { RecentlyViewedService } from '../../../../shared/services/recently-viewed.service'

@Component({
  selector: 'odop-plp-product-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CurrencyPipe, LucideAngularModule, RouterLink],
  template: `
    <article class="plp-card" [class.is-out-of-stock]="!product.inStock" [class.is-list-view]="listView">
      <!-- Image -->
      <div class="plp-card-media">
        <a [routerLink]="['/product', product.slug]" class="plp-card-image-link" [attr.aria-label]="product.title" (click)="recordView()">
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

        <!-- Badge -->
        @if (product.isNew) {
          <span class="plp-card-badge is-new">New</span>
        } @else if (product.isBestseller) {
          <span class="plp-card-badge is-bestseller">Bestseller</span>
        } @else if (product.discountPercent && product.discountPercent >= 15) {
          <span class="plp-card-badge is-offer">{{ product.discountPercent }}% off</span>
        }

        @if (product.giVerified) {
          <span class="plp-card-gi-badge" title="GI Certified — Geographical Indication">GI</span>
        }

        <!-- Quick actions overlay -->
        <div class="plp-card-quick-actions">
          <button
            type="button"
            class="plp-card-action-btn"
            [class.is-wishlisted]="wishlisted()"
            [attr.aria-pressed]="wishlisted()"
            [attr.aria-label]="wishlisted() ? 'Remove from wishlist' : 'Add to wishlist'"
            (click)="toggleWishlist($event)"
          >
            <lucide-icon [img]="Heart" [size]="18" [strokeWidth]="1.75" aria-hidden="true" />
          </button>
          <button
            type="button"
            class="plp-card-action-btn"
            [attr.aria-label]="'Quick view ' + product.title"
            (click)="quickView.emit(product)"
          >
            <lucide-icon [img]="Eye" [size]="18" [strokeWidth]="1.75" aria-hidden="true" />
          </button>
        </div>
      </div>

      <!-- Body -->
      <div class="plp-card-body">
        <p class="plp-card-origin">
          {{ product.district }}
          @if (product.sellerVerified) {
            <lucide-icon [img]="BadgeCheck" [size]="13" [strokeWidth]="1.75" aria-hidden="true" class="plp-card-verified-icon" />
          }
        </p>

        <h3 class="plp-card-title">
          <a [routerLink]="['/product', product.slug]" (click)="recordView()">{{ product.title }}</a>
        </h3>

        <p class="plp-card-seller">{{ product.sellerName }}</p>

        @if (product.reviewCount > 0) {
          <div class="plp-card-rating" [attr.aria-label]="product.rating + ' out of 5, ' + product.reviewCount + ' reviews'">
            <lucide-icon [img]="Star" [size]="13" [strokeWidth]="1.75" aria-hidden="true" class="plp-card-star" />
            <span class="plp-card-rating-value">{{ product.rating }}</span>
            <span class="plp-card-review-count">({{ product.reviewCount }})</span>
          </div>
        }

        <div class="plp-card-price-row">
          <span class="plp-card-price">{{ product.price | currency:'INR':'symbol':'1.0-0' }}</span>
          @if (product.originalPrice) {
            <span class="plp-card-original-price">{{ product.originalPrice | currency:'INR':'symbol':'1.0-0' }}</span>
          }
          @if (product.discountPercent) {
            <span class="plp-card-discount">{{ product.discountPercent }}% off</span>
          }
        </div>

        @if (product.deliveryDays) {
          <p class="plp-card-delivery">Delivery in {{ product.deliveryDays }} days</p>
        }

        <button
          type="button"
          class="plp-card-cta"
          [class.is-added]="added()"
          [disabled]="!product.inStock"
          (click)="handleAddToBag()"
        >
          <lucide-icon [img]="ShoppingBag" [size]="15" [strokeWidth]="1.75" aria-hidden="true" />
          <span>{{ added() ? 'Added!' : (product.inStock ? 'Add to Cart' : 'Out of Stock') }}</span>
        </button>
      </div>
    </article>
  `,
})
export class PlpProductCardComponent {
  @Input({ required: true }) product!: PlpProduct
  @Input() listView = false
  @Output() readonly quickView = new EventEmitter<PlpProduct>()
  @Output() readonly addToBag = new EventEmitter<PlpProduct>()

  readonly Heart = Heart
  readonly Eye = Eye
  readonly ShoppingBag = ShoppingBag
  readonly Star = Star
  readonly BadgeCheck = BadgeCheck

  readonly wishlisted = signal(false)
  readonly added = signal(false)

  private readonly recentlyViewed = inject(RecentlyViewedService)

  toggleWishlist(event: Event) {
    event.preventDefault()
    this.wishlisted.update(v => !v)
  }

  handleAddToBag() {
    if (!this.product.inStock) return
    this.added.set(true)
    this.addToBag.emit(this.product)
    window.setTimeout(() => this.added.set(false), 1800)
  }

  recordView() {
    this.recentlyViewed.record(this.product.id)
  }
}
