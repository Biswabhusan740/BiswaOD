import { CurrencyPipe } from '@angular/common'
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core'
import { Router, RouterLink } from '@angular/router'
import {
  ArrowRight,
  Heart,
  LucideAngularModule,
  Package,
  ShieldCheck,
  ShoppingBag,
  Star,
  Tag,
  Trash2,
  Truck,
} from 'lucide-angular'
import { CheckoutService } from '../../shared/services/checkout.service'
import { CartItem, CartService } from '../../shared/services/cart.service'

@Component({
  selector: 'app-cart-page',
  standalone: true,
  imports: [CurrencyPipe, RouterLink, LucideAngularModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="cart-page">
      <div class="cart-container">
        <!-- Breadcrumb -->
        <nav class="cart-breadcrumb" aria-label="Breadcrumb">
          <a routerLink="/">Home</a>
          <span>›</span>
          <span>Cart</span>
        </nav>

        <h1 class="cart-heading">
          My Cart <span class="cart-count">({{ items().length }} {{ items().length === 1 ? 'Item' : 'Items' }})</span>
        </h1>

        @if (items().length === 0) {
          <div class="cart-empty">
            <lucide-icon [img]="ShoppingBag" [size]="36" />
            <h2>Your cart is empty</h2>
            <p>Explore authentic handloom sarees and handicrafts from Odisha's artisans.</p>
            <a routerLink="/women/sarees" class="cart-primary-btn">Explore Sarees</a>
          </div>
        } @else {
          <div class="cart-layout">
            <!-- Left Column: Cart Items -->
            <section class="cart-items-col">
              <div class="cart-select-bar">
                <label class="cart-check-label">
                  <input type="checkbox" [checked]="allSelected()" (change)="toggleSelectAll()" />
                  <span>Select All ({{ items().length }} {{ items().length === 1 ? 'item' : 'items' }})</span>
                </label>
                <button type="button" class="cart-remove-sel" (click)="removeSelected()" [disabled]="selectedItems().length === 0">
                  <lucide-icon [img]="Trash2" [size]="15" />
                  <span>Remove Selected</span>
                </button>
              </div>

              <div class="cart-list">
                @for (item of items(); track item.id) {
                  <article class="cart-row">
                    <label class="cart-row-check">
                      <input type="checkbox" [checked]="item.selected" (change)="toggleItem(item.id)" />
                    </label>

                    <img [src]="item.image" [alt]="item.title" class="cart-thumb" />

                    <div class="cart-info">
                      <span class="cart-certified">ODOP Certified</span>
                      <h2 class="cart-item-title">{{ item.title }}</h2>
                      <p class="cart-item-meta">{{ item.material }}</p>
                      <div class="cart-rating">
                        <lucide-icon [img]="Star" [size]="14" />
                        <span>{{ item.rating }} ({{ item.reviewCount }})</span>
                      </div>
                      <div class="cart-price-line">
                        @if (item.originalPrice > item.price) {
                          <span class="cart-off-pill">{{ discountPct(item) }}% OFF</span>
                          <span class="cart-mrp">{{ item.originalPrice | currency:'INR':'symbol':'1.0-0' }}</span>
                        }
                        <strong class="cart-price">{{ item.price | currency:'INR':'symbol':'1.0-0' }}</strong>
                      </div>
                      <p class="cart-delivery">
                        <lucide-icon [img]="Truck" [size]="14" />
                        <span>{{ item.deliveryText }}</span>
                      </p>
                    </div>

                    <div class="cart-qty-col">
                      <div class="cart-qty-box">
                        <button type="button" (click)="updateQty(item.id, -1)" [disabled]="item.qty <= 1">−</button>
                        <span>{{ item.qty }}</span>
                        <button type="button" (click)="updateQty(item.id, 1)">+</button>
                      </div>
                    </div>

                    <div class="cart-actions-col">
                      <button type="button" class="cart-action-link" (click)="removeItem(item.id)">
                        <lucide-icon [img]="Heart" [size]="15" />
                        <span>Save for later</span>
                      </button>
                      <button type="button" class="cart-action-link is-del" (click)="removeItem(item.id)">
                        <lucide-icon [img]="Trash2" [size]="15" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </article>
                }
              </div>
            </section>

            <!-- Right Column: Order Summary -->
            <aside class="cart-summary-col">
              <div class="cart-summary-card">
                <h2 class="cart-sum-title">Order Summary</h2>
                <div class="cart-sum-rows">
                  <div class="cart-sum-row">
                    <span>Selected Items ({{ selectedItems().length }})</span>
                    <span>{{ totalSelling() | currency:'INR':'symbol':'1.0-0' }}</span>
                  </div>
                  <div class="cart-sum-row">
                    <span>Total MRP</span>
                    <span>{{ totalMrp() | currency:'INR':'symbol':'1.0-0' }}</span>
                  </div>
                  @if (totalDiscount() > 0) {
                    <div class="cart-sum-row">
                      <span>Product Discount</span>
                      <span class="cart-green">−{{ totalDiscount() | currency:'INR':'symbol':'1.0-0' }}</span>
                    </div>
                  }
                  <div class="cart-sum-row">
                    <span>Delivery Charges</span>
                    <span class="cart-green">FREE</span>
                  </div>
                </div>

                <div class="cart-total-box">
                  <span>Total Amount</span>
                  <strong>{{ totalSelling() | currency:'INR':'symbol':'1.0-0' }}</strong>
                </div>

                @if (totalDiscount() > 0) {
                  <div class="cart-save-bar">
                    <lucide-icon [img]="Tag" [size]="15" />
                    <span>You will save {{ totalDiscount() | currency:'INR':'symbol':'1.0-0' }} on this order</span>
                  </div>
                }

                <button
                  type="button"
                  class="cart-primary-btn"
                  style="width: 100%; margin-top: 16px;"
                  [disabled]="selectedItems().length === 0"
                  (click)="proceedToCheckout()"
                >
                  <span>Proceed to Checkout</span>
                  <lucide-icon [img]="ArrowRight" [size]="18" />
                </button>
              </div>

              <div class="cart-trust-note">
                <lucide-icon [img]="ShieldCheck" [size]="22" />
                <div>
                  <strong>Safe and secure payments.</strong>
                  <span>Easy returns. 100% authentic products.</span>
                </div>
              </div>
            </aside>
          </div>

          <footer class="cart-footer-strip">
            <div class="cart-strip-item">
              <lucide-icon [img]="Truck" [size]="24" />
              <div>
                <strong>Reliable Delivery</strong>
                <span>Across Odisha &amp; India</span>
              </div>
            </div>
            <span class="cart-strip-sep"></span>
            <div class="cart-strip-item">
              <lucide-icon [img]="Package" [size]="24" />
              <div>
                <strong>Easy Returns</strong>
                <span>Hassle-free process</span>
              </div>
            </div>
            <span class="cart-strip-sep"></span>
            <div class="cart-strip-item">
              <lucide-icon [img]="ShieldCheck" [size]="24" />
              <div>
                <strong>Authentic Products</strong>
                <span>Direct from Odisha's artisans</span>
              </div>
            </div>
          </footer>
        }
      </div>
    </div>
  `,
  styles: [`
    .cart-page {
      min-height: calc(100dvh - 80px);
      background:
        radial-gradient(ellipse at 35% 0%, rgba(255, 255, 255, 0.85) 0%, transparent 65%),
        linear-gradient(135deg, #FFFCF8 0%, #FDF5EC 35%, #FBEBDD 70%, #F7E0CE 100%);
      color: #241815;
    }
    .cart-container {
      width: min(100% - 48px, 1180px);
      margin-inline: auto;
      padding: 20px 0 48px;
    }
    .cart-breadcrumb {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 13px;
      color: #59443C;
      margin-bottom: 10px;
    }
    .cart-breadcrumb a { color: #59443C; text-decoration: none; }
    .cart-breadcrumb a:hover { color: #581519; }
    .cart-heading {
      margin: 0 0 18px;
      font-size: 26px;
      font-weight: 700;
      color: #581519;
    }
    .cart-count { font-size: 16px; font-weight: 500; color: #59443C; }
    .cart-layout {
      display: grid;
      grid-template-columns: minmax(0, 1.6fr) minmax(320px, 1fr);
      gap: 28px;
      align-items: start;
    }
    .cart-items-col {
      background: #FFFCF7;
      border: 1px solid #DDCDBD;
      border-radius: 16px;
      overflow: hidden;
    }
    .cart-select-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 14px 20px;
      border-bottom: 1px solid #EDE0D4;
      background: #FFF9F3;
    }
    .cart-check-label {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-size: 14px;
      font-weight: 600;
      color: #241815;
      cursor: pointer;
    }
    .cart-check-label input, .cart-row-check input {
      width: 17px;
      height: 17px;
      accent-color: #850E19;
      cursor: pointer;
    }
    .cart-remove-sel {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      border: 0;
      background: transparent;
      color: #850E19;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
    }
    .cart-remove-sel:disabled { opacity: 0.45; cursor: not-allowed; }
    .cart-list { display: flex; flex-direction: column; }
    .cart-row {
      display: grid;
      grid-template-columns: 24px 96px minmax(0, 1fr) auto auto;
      gap: 16px;
      align-items: center;
      padding: 18px 20px;
      border-bottom: 1px solid #EDE0D4;
    }
    .cart-row:last-child { border-bottom: 0; }
    .cart-thumb {
      width: 96px;
      height: 112px;
      border-radius: 12px;
      object-fit: cover;
      border: 1px solid #EDE0D4;
    }
    .cart-certified {
      display: inline-block;
      padding: 2px 8px;
      border-radius: 999px;
      background: #E8F2E3;
      color: #1E4620;
      font-size: 11px;
      font-weight: 700;
      margin-bottom: 4px;
    }
    .cart-item-title {
      margin: 0 0 4px;
      font-size: 16px;
      font-weight: 600;
      color: #241815;
    }
    .cart-item-meta { margin: 0 0 4px; font-size: 13px; color: #59443C; }
    .cart-rating {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      font-size: 12px;
      font-weight: 600;
      color: #32613B;
      margin-bottom: 6px;
    }
    .cart-price-line {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 6px;
    }
    .cart-off-pill {
      padding: 2px 7px;
      border-radius: 6px;
      background: #E8F2E3;
      color: #1E4620;
      font-size: 11px;
      font-weight: 700;
    }
    .cart-mrp { font-size: 13px; color: #8C7368; text-decoration: line-through; }
    .cart-price { font-size: 18px; color: #581519; }
    .cart-delivery {
      margin: 0;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
      color: #59443C;
    }
    .cart-qty-box {
      display: inline-flex;
      align-items: center;
      border: 1px solid #DDCDBD;
      border-radius: 8px;
      overflow: hidden;
      background: #FFFFFF;
    }
    .cart-qty-box button {
      width: 30px;
      height: 32px;
      border: 0;
      background: #FBE9E3;
      color: #581519;
      font-weight: 700;
      cursor: pointer;
    }
    .cart-qty-box span { padding: 0 12px; font-size: 13px; font-weight: 600; }
    .cart-actions-col {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .cart-action-link {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      border: 0;
      background: transparent;
      color: #59443C;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
    }
    .cart-action-link.is-del { color: #A32929; }
    .cart-summary-card {
      background: #FFFCF7;
      border: 1px solid #DDCDBD;
      border-radius: 18px;
      padding: 22px;
      box-shadow: 0 8px 24px rgba(88, 21, 25, 0.05);
    }
    .cart-sum-title { margin: 0 0 14px; font-size: 20px; font-weight: 700; color: #581519; }
    .cart-sum-rows { display: flex; flex-direction: column; gap: 10px; }
    .cart-sum-row { display: flex; justify-content: space-between; font-size: 14px; color: #241815; }
    .cart-green { color: #1E4620; font-weight: 600; }
    .cart-total-box {
      margin-top: 14px;
      padding: 12px 14px;
      border-radius: 10px;
      background: #FBE9E3;
      display: flex;
      justify-content: space-between;
      align-items: center;
      color: #581519;
    }
    .cart-total-box span { font-size: 16px; font-weight: 700; }
    .cart-total-box strong { font-size: 22px; font-weight: 800; }
    .cart-save-bar {
      margin-top: 12px;
      padding: 10px 12px;
      border-radius: 10px;
      background: #E8F2E3;
      color: #1E4620;
      font-size: 13px;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .cart-primary-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      min-height: 48px;
      padding: 12px 24px;
      border-radius: 12px;
      border: 1px solid #850E19;
      background: linear-gradient(180deg, #A7102D 0%, #850E19 55%, #690B13 100%);
      color: #FFFFFF;
      font-size: 15px;
      font-weight: 600;
      text-decoration: none;
      cursor: pointer;
    }
    .cart-trust-note {
      margin-top: 16px;
      display: flex;
      align-items: center;
      gap: 12px;
      color: #59443C;
      font-size: 13px;
    }
    .cart-trust-note strong { display: block; color: #241815; }
    .cart-footer-strip {
      max-width: 860px;
      margin: 36px auto 0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 24px;
      flex-wrap: wrap;
    }
    .cart-strip-item {
      display: flex;
      align-items: center;
      gap: 12px;
      color: #581519;
    }
    .cart-strip-item strong { display: block; font-size: 14px; color: #241815; }
    .cart-strip-item span { font-size: 12px; color: #59443C; }
    .cart-strip-sep { width: 1px; height: 32px; background: #DDCDBD; }
    .cart-empty {
      background: #FFFCF7;
      border: 1px solid #DDCDBD;
      border-radius: 18px;
      padding: 48px 24px;
      text-align: center;
      color: #581519;
    }
    .cart-empty h2 { margin: 12px 0 6px; }
    .cart-empty p { margin: 0 0 20px; color: #59443C; }
    @media (max-width: 900px) {
      .cart-layout { grid-template-columns: 1fr; }
      .cart-row { grid-template-columns: 24px 80px 1fr; }
      .cart-qty-col, .cart-actions-col { grid-column: 2 / -1; flex-direction: row; }
    }
  `],
})
export class CartPageComponent {
  private readonly checkout = inject(CheckoutService)
  private readonly cart = inject(CartService)
  private readonly router = inject(Router)

  readonly items = this.cart.items
  readonly selectedItems = this.cart.selectedItems
  readonly allSelected = this.cart.allSelected
  readonly totalMrp = this.cart.totalMrp
  readonly totalSelling = this.cart.totalSelling
  readonly totalDiscount = this.cart.totalDiscount

  readonly Trash2 = Trash2
  readonly Heart = Heart
  readonly Star = Star
  readonly Truck = Truck
  readonly Tag = Tag
  readonly ArrowRight = ArrowRight
  readonly ShieldCheck = ShieldCheck
  readonly Package = Package
  readonly ShoppingBag = ShoppingBag

  discountPct(item: CartItem): number {
    if (!item.originalPrice || item.originalPrice <= item.price) return 0
    return Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)
  }

  toggleSelectAll(): void {
    this.cart.toggleSelectAll()
  }

  toggleItem(id: string): void {
    this.cart.toggleItem(id)
  }

  updateQty(id: string, delta: number): void {
    this.cart.updateQty(id, delta)
  }

  removeItem(id: string): void {
    this.cart.removeItem(id)
  }

  removeSelected(): void {
    this.cart.removeSelected()
  }

  proceedToCheckout(): void {
    const first = this.selectedItems()[0]
    if (!first) return
    this.checkout.startCheckout({
      id: first.id,
      slug: first.slug,
      title: first.title,
      sellerName: first.sellerName,
      image: first.image,
      price: first.price,
      originalPrice: first.originalPrice,
      rating: first.rating,
      reviewCount: first.reviewCount,
      material: first.material,
      qty: first.qty,
    })
    this.router.navigate(['/checkout'])
  }
}
