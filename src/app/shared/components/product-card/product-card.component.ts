import { CurrencyPipe } from '@angular/common'
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, signal } from '@angular/core'
import { RouterLink } from '@angular/router'
import { Eye, Heart, LucideAngularModule, ShoppingBag, Star } from 'lucide-angular'
import type { Product } from '../../../core/models/home.model'
import { ParallaxDirective } from '../../directives/parallax.directive'

@Component({
  selector: 'odop-product-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CurrencyPipe, LucideAngularModule, ParallaxDirective, RouterLink],
  template: `
    <article class="odop-product-card">
      <div class="odop-product-media">
        <img
          [odopParallax]="4"
          [src]="product.image.src"
          [alt]="product.image.alt"
          [width]="product.image.width"
          [height]="product.image.height"
          loading="lazy"
          decoding="async"
        />
        @if (product.isNew) {
          <span class="odop-product-tag">New</span>
        } @else if (product.discountPercent) {
          <span class="odop-product-tag is-offer">-{{ product.discountPercent }}%</span>
        }
        @if (product.giVerified) {
          <span class="odop-product-tag is-gi-verified">GI verified</span>
        }
        @if (product.previewOnly) {
          <span class="odop-product-tag is-preview">Preview</span>
        }

        <div class="odop-product-quick-actions">
          <button
            type="button"
            class="odop-icon-pill"
            [class.is-wishlisted]="wishlisted()"
            [attr.aria-pressed]="wishlisted()"
            [attr.aria-label]="(wishlisted() ? 'Remove from wishlist: ' : 'Add to wishlist: ') + product.title"
            (click)="toggleWishlist()"
          >
            <lucide-icon [img]="Heart" [size]="20" [strokeWidth]="1.75" aria-hidden="true" />
          </button>
          <button
            type="button"
            class="odop-icon-pill"
            [attr.aria-label]="'Quick view ' + product.title"
            (click)="quickView.emit(product)"
          >
            <lucide-icon [img]="Eye" [size]="20" [strokeWidth]="1.75" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div class="odop-product-body">
        <div class="odop-product-pattern" aria-hidden="true"></div>
        <p class="odop-product-origin">{{ product.district }} · {{ product.sellerName }}</p>
        <h3 class="odop-product-title">
          <a [routerLink]="['/product', product.id]">{{ product.title }}</a>
        </h3>

        <div class="odop-product-meta">
          <div class="odop-product-price">
            <span class="price-current">{{ product.price | currency:'INR':'symbol':'1.0-0' }}</span>
            @if (product.originalPrice) {
              <span class="price-original">{{ product.originalPrice | currency:'INR':'symbol':'1.0-0' }}</span>
            }
          </div>
          @if (product.reviewCount > 0) {
            <div class="odop-product-rating" [attr.aria-label]="'Rated ' + product.rating + ' out of 5'">
              <lucide-icon [img]="Star" [size]="16" [strokeWidth]="1.75" aria-hidden="true" />
              <span>{{ product.rating }}</span>
              <span class="rating-count">({{ product.reviewCount }})</span>
            </div>
          }
        </div>

        <button
          type="button"
          class="odop-bag-btn"
          [disabled]="!product.inStock"
          (click)="handleAddToBag()"
        >
          <lucide-icon [img]="ShoppingBag" [size]="18" [strokeWidth]="1.75" aria-hidden="true" />
          <span>{{ added() ? 'Added to Bag' : (product.inStock ? 'Add to Bag' : 'Out of Stock') }}</span>
        </button>
      </div>
    </article>
  `,
})
export class ProductCardComponent {
  @Input({ required: true }) product!: Product
  @Output() readonly quickView = new EventEmitter<Product>()
  @Output() readonly addToBag = new EventEmitter<Product>()

  readonly Heart = Heart
  readonly Eye = Eye
  readonly Star = Star
  readonly ShoppingBag = ShoppingBag

  readonly wishlisted = signal(false)
  readonly added = signal(false)

  toggleWishlist() {
    this.wishlisted.update(v => !v)
  }

  handleAddToBag() {
    this.added.set(true)
    this.addToBag.emit(this.product)
    window.setTimeout(() => this.added.set(false), 1800)
  }
}
