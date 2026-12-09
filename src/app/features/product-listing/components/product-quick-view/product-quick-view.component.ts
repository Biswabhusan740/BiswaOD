import { CurrencyPipe } from '@angular/common'
import { ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Output, ViewChild, signal } from '@angular/core'
import { RouterLink } from '@angular/router'
import { ArrowRight, BadgeCheck, Heart, LucideAngularModule, ShoppingBag, Star, X } from 'lucide-angular'
import type { PlpProduct } from '../../models/plp.model'

@Component({
  selector: 'odop-product-quick-view',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CurrencyPipe, LucideAngularModule, RouterLink],
  template: `
    <dialog
      #dialogEl
      class="plp-qv-dialog"
      aria-labelledby="plp-qv-title"
      (close)="handleClose()"
      (click)="onBackdropClick($event)"
    >
      <div class="plp-qv-panel" (click)="$event.stopPropagation()">
        <button
          type="button"
          class="plp-qv-close"
          aria-label="Close quick view"
          autofocus
          (click)="dialogEl.close()"
        >
          <lucide-icon [img]="X" [size]="18" [strokeWidth]="1.75" aria-hidden="true" />
        </button>

        @if (product(); as item) {
          <div class="plp-qv-grid">
            <!-- Image -->
            <div class="plp-qv-media">
              <img [src]="item.image" [alt]="item.imageAlt" loading="lazy" />
              @if (item.giVerified) {
                <span class="plp-qv-gi-badge">
                  <lucide-icon [img]="BadgeCheck" [size]="13" aria-hidden="true" />
                  GI Certified
                </span>
              }
            </div>

            <!-- Details -->
            <div class="plp-qv-details">
              <p class="plp-qv-origin">{{ item.district }} · {{ item.sellerName }}</p>
              <h2 id="plp-qv-title" class="plp-qv-title">{{ item.title }}</h2>

              @if (item.reviewCount > 0) {
                <div class="plp-qv-rating" [attr.aria-label]="item.rating + ' out of 5, ' + item.reviewCount + ' reviews'">
                  <lucide-icon [img]="Star" [size]="14" aria-hidden="true" class="plp-qv-star" />
                  <span>{{ item.rating }}</span>
                  <span class="plp-qv-review-count">({{ item.reviewCount }} reviews)</span>
                </div>
              }

              <div class="plp-qv-price-row">
                <span class="plp-qv-price">{{ item.price | currency:'INR':'symbol':'1.0-0' }}</span>
                @if (item.originalPrice) {
                  <del class="plp-qv-original">{{ item.originalPrice | currency:'INR':'symbol':'1.0-0' }}</del>
                }
                @if (item.discountPercent) {
                  <span class="plp-qv-discount">{{ item.discountPercent }}% off</span>
                }
              </div>

              <p class="plp-qv-description">{{ item.description }}</p>

              <!-- Attributes -->
              <dl class="plp-qv-attributes">
                @if (item.craft) {
                  <div><dt>Technique</dt><dd>{{ item.craft }}</dd></div>
                }
                @if (item.material || item.fabric) {
                  <div><dt>Material</dt><dd>{{ item.material ?? item.fabric }}</dd></div>
                }
                @if (item.colour) {
                  <div><dt>Colour</dt><dd>{{ item.colour }}</dd></div>
                }
                @if (item.occasion) {
                  <div><dt>Occasion</dt><dd>{{ item.occasion }}</dd></div>
                }
                @if (item.deliveryDays) {
                  <div><dt>Delivery</dt><dd>{{ item.deliveryDays }} days</dd></div>
                }
              </dl>

              <p class="plp-qv-stock" [class.is-oos]="!item.inStock">
                {{ item.inStock ? '✓ Available for dispatch' : 'Currently out of stock' }}
              </p>

              <div class="plp-qv-actions">
                <button
                  type="button"
                  class="plp-qv-wishlist-btn"
                  [class.is-active]="wishlisted()"
                  [attr.aria-pressed]="wishlisted()"
                  aria-label="Add to wishlist"
                  (click)="toggleWishlist()"
                >
                  <lucide-icon [img]="Heart" [size]="18" [strokeWidth]="1.75" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  class="plp-qv-add-btn"
                  [disabled]="!item.inStock"
                  (click)="addToBag.emit(item); dialogEl.close()"
                >
                  <lucide-icon [img]="ShoppingBag" [size]="16" [strokeWidth]="1.75" aria-hidden="true" />
                  <span>Add to Cart</span>
                </button>

                <a
                  class="plp-qv-view-btn"
                  [routerLink]="['/product', item.slug]"
                  (click)="dialogEl.close()"
                >
                  <span>View Full Details</span>
                  <lucide-icon [img]="ArrowRight" [size]="15" [strokeWidth]="1.75" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        }
      </div>
    </dialog>
  `,
})
export class ProductQuickViewComponent {
  @Output() readonly addToBag = new EventEmitter<PlpProduct>()
  @ViewChild('dialogEl', { static: true }) private dialogRef!: ElementRef<HTMLDialogElement>

  readonly X = X
  readonly Star = Star
  readonly Heart = Heart
  readonly ShoppingBag = ShoppingBag
  readonly BadgeCheck = BadgeCheck
  readonly ArrowRight = ArrowRight

  readonly product = signal<PlpProduct | null>(null)
  readonly wishlisted = signal(false)
  private returnFocus: HTMLElement | null = null

  open(product: PlpProduct, trigger?: HTMLElement) {
    this.returnFocus = trigger ?? null
    this.wishlisted.set(false)
    this.product.set(product)
    this.dialogRef.nativeElement.showModal()
  }

  toggleWishlist(): void {
    this.wishlisted.update(value => !value)
  }

  handleClose() {
    this.product.set(null)
    this.returnFocus?.focus()
    this.returnFocus = null
  }

  onBackdropClick(event: MouseEvent) {
    if (event.target === this.dialogRef.nativeElement) {
      this.dialogRef.nativeElement.close()
    }
  }
}
