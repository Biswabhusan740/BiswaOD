import { CurrencyPipe } from '@angular/common'
import { ChangeDetectionStrategy, Component, inject } from '@angular/core'
import { RouterLink } from '@angular/router'
import { LucideAngularModule, Package, ShoppingBag, Truck, CheckCircle2 } from 'lucide-angular'
import { CheckoutService } from '../../shared/services/checkout.service'

@Component({
  selector: 'app-my-orders',
  standalone: true,
  imports: [CurrencyPipe, RouterLink, LucideAngularModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="orders-page">
      <div class="orders-container">
        <div class="orders-header">
          <div>
            <h1 class="orders-title">My Orders</h1>
            <p class="orders-subtitle">Track and review your ODOP Odisha purchases</p>
          </div>
          <a routerLink="/women/sarees" class="orders-shop-link">
            <lucide-icon [img]="ShoppingBag" [size]="16" />
            Continue Shopping
          </a>
        </div>

        @if (checkout.orders().length === 0) {
          <div class="orders-empty">
            <div class="orders-empty-icon">
              <lucide-icon [img]="Package" [size]="32" />
            </div>
            <h2>No orders placed yet</h2>
            <p>Once you complete a purchase, your order details will appear here immediately.</p>
            <a routerLink="/women/sarees" class="orders-cta">Explore Handloom Sarees</a>
          </div>
        } @else {
          <div class="orders-list">
            @for (order of checkout.orders(); track order.orderId) {
              <article class="order-card">
                <div class="order-card-top">
                  <div class="order-meta">
                    <span class="order-id">{{ order.orderId }}</span>
                    <span class="order-date">Placed on {{ order.placedAt }}</span>
                  </div>
                  <span class="order-status">
                    <lucide-icon [img]="CheckCircle2" [size]="14" />
                    {{ order.status }}
                  </span>
                </div>

                <div class="order-card-body">
                  <img [src]="order.item.image" [alt]="order.item.title" class="order-thumb" />
                  <div class="order-info">
                    <span class="order-seller">{{ order.item.sellerName }}</span>
                    <h3 class="order-item-title">{{ order.item.title }}</h3>
                    <p class="order-item-meta">
                      {{ order.item.material }} · Qty: {{ order.item.qty }} · Paid via {{ order.paymentMethod.toUpperCase() }}
                    </p>
                    <p class="order-address">
                      Delivering to: <strong>{{ order.address.name }}</strong>, {{ order.address.city }}, {{ order.address.state }} – {{ order.address.pin }}
                    </p>
                  </div>
                  <div class="order-price-col">
                    <span class="order-total">{{ order.totalAmount | currency:'INR':'symbol':'1.0-0' }}</span>
                    <span class="order-delivery">
                      <lucide-icon [img]="Truck" [size]="14" />
                      Expected {{ order.expectedDelivery }}
                    </span>
                  </div>
                </div>
              </article>
            }
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .orders-page {
      min-height: 65dvh;
      background: #FDF8F3;
      padding: 32px clamp(16px, 3vw, 48px) 56px;
      color: #291815;
    }
    .orders-container {
      max-width: 1080px;
      margin: 0 auto;
    }
    .orders-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      margin-bottom: 24px;
      flex-wrap: wrap;
    }
    .orders-title {
      margin: 0;
      font-size: 28px;
      font-weight: 700;
      color: #581519;
    }
    .orders-subtitle {
      margin: 4px 0 0;
      font-size: 14px;
      color: #6B4F45;
    }
    .orders-shop-link {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 10px 18px;
      border-radius: 10px;
      border: 1.5px solid #581519;
      color: #581519;
      font-size: 14px;
      font-weight: 600;
      text-decoration: none;
      background: #FFFFFF;
    }
    .orders-empty {
      background: #FFFFFF;
      border: 1px solid #E7CDB9;
      border-radius: 16px;
      padding: 48px 24px;
      text-align: center;
      box-shadow: 0 8px 24px rgba(88, 21, 25, 0.05);
    }
    .orders-empty-icon {
      width: 64px;
      height: 64px;
      border-radius: 50%;
      background: #F7E8DC;
      color: #581519;
      display: grid;
      place-items: center;
      margin: 0 auto 16px;
    }
    .orders-empty h2 {
      margin: 0 0 8px;
      font-size: 20px;
      color: #581519;
    }
    .orders-empty p {
      margin: 0 0 20px;
      font-size: 14px;
      color: #6B4F45;
    }
    .orders-cta {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 12px 24px;
      border-radius: 10px;
      background: #850E19;
      color: #FFFFFF;
      font-size: 14px;
      font-weight: 600;
      text-decoration: none;
    }
    .orders-list {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .order-card {
      background: #FFFFFF;
      border: 1px solid #E7CDB9;
      border-radius: 16px;
      padding: 20px;
      box-shadow: 0 4px 16px rgba(88, 21, 25, 0.04);
    }
    .order-card-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding-bottom: 14px;
      border-bottom: 1px solid #F3E2D3;
      margin-bottom: 16px;
      flex-wrap: wrap;
    }
    .order-meta {
      display: flex;
      align-items: center;
      gap: 12px;
      flex-wrap: wrap;
    }
    .order-id {
      font-size: 14px;
      font-weight: 700;
      color: #581519;
    }
    .order-date {
      font-size: 13px;
      color: #6B4F45;
    }
    .order-status {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 10px;
      border-radius: 999px;
      background: #E1EBD5;
      color: #285432;
      font-size: 12px;
      font-weight: 600;
    }
    .order-card-body {
      display: grid;
      grid-template-columns: 88px 1fr auto;
      gap: 16px;
      align-items: center;
    }
    .order-thumb {
      width: 88px;
      height: 108px;
      object-fit: cover;
      border-radius: 10px;
      border: 1px solid #E7CDB9;
    }
    .order-seller {
      font-size: 12px;
      font-weight: 600;
      color: #850E19;
    }
    .order-item-title {
      margin: 4px 0 6px;
      font-size: 16px;
      font-weight: 600;
      color: #291815;
    }
    .order-item-meta, .order-address {
      margin: 2px 0;
      font-size: 13px;
      color: #6B4F45;
    }
    .order-price-col {
      text-align: right;
      display: flex;
      flex-direction: column;
      gap: 6px;
      align-items: flex-end;
    }
    .order-total {
      font-size: 20px;
      font-weight: 700;
      color: #581519;
    }
    .order-delivery {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
      font-weight: 600;
      color: #2D5A3D;
    }
    @media (max-width: 680px) {
      .order-card-body {
        grid-template-columns: 72px 1fr;
      }
      .order-price-col {
        grid-column: 1 / -1;
        align-items: flex-start;
        text-align: left;
      }
    }
  `],
})
export class MyOrdersComponent {
  readonly checkout = inject(CheckoutService)
  readonly Package = Package
  readonly ShoppingBag = ShoppingBag
  readonly Truck = Truck
  readonly CheckCircle2 = CheckCircle2
}
