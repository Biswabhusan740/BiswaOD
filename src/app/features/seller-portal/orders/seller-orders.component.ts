import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { CheckCircle2, PackageCheck, Truck } from 'lucide-angular';
import { LucideAngularModule } from 'lucide-angular';
import { OrderStatus, SellerPortalService } from '../services/seller-portal.service';

@Component({
  selector: 'odop-seller-orders',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CurrencyPipe, LucideAngularModule],
  template: `
    <div class="so-page">
      <header class="so-head">
        <div>
          <h1>Orders &amp; Fulfilment</h1>
          <p>Confirm incoming orders, pack safely, and mark dispatches with tracking IDs.</p>
        </div>
      </header>

      <div class="so-tabs">
        @for (t of tabs; track t.value) {
          <button
            type="button"
            [class.active]="filter() === t.value"
            (click)="filter.set(t.value)"
          >
            {{ t.label }}
          </button>
        }
      </div>

      <div class="so-list">
        @for (order of filteredOrders(); track order.id) {
          <article class="so-card">
            <img [src]="order.productImage" [alt]="order.productTitle" class="so-thumb" />
            <div class="so-info">
              <div class="so-top-row">
                <strong>{{ order.orderNumber }}</strong>
                <span class="so-badge" [attr.data-status]="order.status">{{ order.status }}</span>
              </div>
              <h3>{{ order.productTitle }} × {{ order.quantity }}</h3>
              <p>
                Buyer: <strong>{{ order.customerName }}</strong> · {{ order.customerCity }}, {{ order.customerDistrict }} ·
                {{ order.paymentMode }}
              </p>
              <small>Ordered: {{ order.orderedAt }} · Dispatch by: {{ order.dispatchBy }}</small>
              @if (order.trackingId) {
                <small class="so-trk">Tracking: {{ order.trackingId }}</small>
              }
            </div>
            <div class="so-right">
              <div class="so-amt">{{ order.amount | currency:'INR':'symbol':'1.0-0' }}</div>
              @if (order.status === 'new') {
                <button type="button" class="so-btn" (click)="portal.updateOrderStatus(order.id, 'confirmed')">
                  <lucide-icon [img]="icons.CheckCircle2" [size]="15" />
                  <span>Confirm Order</span>
                </button>
              } @else if (order.status === 'confirmed') {
                <button type="button" class="so-btn" (click)="portal.updateOrderStatus(order.id, 'packed')">
                  <lucide-icon [img]="icons.PackageCheck" [size]="15" />
                  <span>Mark Packed</span>
                </button>
              } @else if (order.status === 'packed') {
                <button type="button" class="so-btn" (click)="portal.updateOrderStatus(order.id, 'shipped')">
                  <lucide-icon [img]="icons.Truck" [size]="15" />
                  <span>Mark Shipped</span>
                </button>
              }
            </div>
          </article>
        }
      </div>
    </div>
  `,
  styles: [`
    .so-page { display: flex; flex-direction: column; gap: 18px; }
    .so-head h1 { margin: 0 0 4px; font-family: var(--font-serif, Georgia, serif); font-size: 26px; color: #581519; }
    .so-head p { margin: 0; font-size: 14px; color: #6B4F45; }
    .so-tabs { display: flex; gap: 8px; flex-wrap: wrap; }
    .so-tabs button {
      border: 1px solid #DDD0BC; background: #FFFCF7; color: #6B4F45;
      padding: 7px 14px; border-radius: 999px; font-size: 13px; font-weight: 600; cursor: pointer;
    }
    .so-tabs button.active { background: #581519; border-color: #581519; color: #FFFCF7; }
    .so-list { display: flex; flex-direction: column; gap: 12px; }
    .so-card {
      background: #FFFCF7; border: 1px solid #DDD0BC; border-radius: 14px;
      padding: 16px 18px; display: flex; align-items: center; gap: 16px; flex-wrap: wrap;
    }
    .so-thumb { width: 68px; height: 68px; border-radius: 10px; object-fit: cover; border: 1px solid #DDD0BC; }
    .so-info { flex: 1; min-width: 240px; display: flex; flex-direction: column; gap: 3px; }
    .so-top-row { display: flex; align-items: center; gap: 10px; font-size: 13px; }
    .so-info h3 { margin: 2px 0; font-size: 16px; color: #1E1210; }
    .so-info p, .so-info small { margin: 0; font-size: 12px; color: #6B4F45; }
    .so-trk { color: #23633A !important; font-weight: 600; }
    .so-badge {
      padding: 2px 9px; border-radius: 999px; font-size: 11px; font-weight: 700;
      text-transform: capitalize; background: #F4E7D5; color: #581519;
    }
    .so-badge[data-status='delivered'] { background: #E5ECD9; color: #23633A; }
    .so-right { display: flex; flex-direction: column; align-items: flex-end; gap: 8px; }
    .so-amt { font-size: 18px; font-weight: 700; color: #1E1210; }
    .so-btn {
      display: inline-flex; align-items: center; gap: 6px; padding: 8px 14px;
      border-radius: 9px; border: 0; background: #581519; color: #FFFCF7;
      font-size: 13px; font-weight: 600; cursor: pointer;
    }
  `],
})
export class SellerOrdersComponent {
  readonly portal = inject(SellerPortalService);
  readonly icons = { CheckCircle2, PackageCheck, Truck };
  readonly filter = signal<'all' | OrderStatus>('all');

  readonly tabs: { label: string; value: 'all' | OrderStatus }[] = [
    { label: 'All Orders', value: 'all' },
    { label: 'New', value: 'new' },
    { label: 'Confirmed', value: 'confirmed' },
    { label: 'Packed', value: 'packed' },
    { label: 'Shipped', value: 'shipped' },
    { label: 'Delivered', value: 'delivered' },
  ];

  readonly filteredOrders = computed(() => {
    const f = this.filter();
    return f === 'all' ? this.portal.orders() : this.portal.orders().filter((o) => o.status === f);
  });
}
