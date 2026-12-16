import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { SellerPortalService } from '../services/seller-portal.service';

@Component({
  selector: 'odop-seller-offers',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CurrencyPipe],
  template: `
    <div class="sof-page">
      <header class="sof-head">
        <h1>Offers, Collections &amp; Experience Odisha</h1>
        <p>Tag your products into curated marketplace collections and budget tiers (Under ₹199 / ₹499 / ₹999).</p>
      </header>

      <div class="sof-list">
        @for (p of portal.products(); track p.id) {
          <article class="sof-card">
            <img [src]="p.image" [alt]="p.title" />
            <div class="sof-body">
              <div class="sof-title-row">
                <h3>{{ p.title }}</h3>
                <strong>{{ p.price | currency:'INR':'symbol':'1.0-0' }}</strong>
              </div>
              <p class="sof-tier">Budget Tier: <strong>{{ p.budgetTier }}</strong></p>
              <div class="sof-chips">
                @for (col of availableCollections; track col) {
                  <button
                    type="button"
                    [class.active]="p.collections.includes(col)"
                    (click)="portal.toggleCollectionForProduct(p.id, col)"
                  >
                    {{ p.collections.includes(col) ? '✓ ' : '+ ' }}{{ col }}
                  </button>
                }
              </div>
            </div>
          </article>
        }
      </div>
    </div>
  `,
  styles: [`
    .sof-page { display: flex; flex-direction: column; gap: 18px; }
    .sof-head h1 { margin: 0 0 4px; font-family: var(--font-serif, Georgia, serif); font-size: 26px; color: #581519; }
    .sof-head p { margin: 0; font-size: 14px; color: #6B4F45; }
    .sof-list { display: flex; flex-direction: column; gap: 14px; }
    .sof-card {
      background: #FFFCF7; border: 1px solid #DDD0BC; border-radius: 14px;
      padding: 16px; display: flex; gap: 16px; align-items: flex-start; flex-wrap: wrap;
    }
    .sof-card img { width: 76px; height: 76px; border-radius: 10px; object-fit: cover; border: 1px solid #DDD0BC; }
    .sof-body { flex: 1; min-width: 240px; }
    .sof-title-row { display: flex; justify-content: space-between; gap: 12px; }
    .sof-title-row h3 { margin: 0 0 4px; font-size: 16px; }
    .sof-tier { margin: 0 0 10px; font-size: 13px; color: #6B4F45; }
    .sof-chips { display: flex; gap: 8px; flex-wrap: wrap; }
    .sof-chips button {
      border: 1px solid #DDD0BC; background: #F8F2E8; color: #4A352D;
      padding: 5px 12px; border-radius: 999px; font-size: 12px; font-weight: 600; cursor: pointer;
    }
    .sof-chips button.active { background: #581519; border-color: #581519; color: #FFFCF7; }
  `],
})
export class SellerOffersComponent {
  readonly portal = inject(SellerPortalService);
  readonly availableCollections = [
    'Festive Gifting',
    'Temple Heritage',
    'Handloom Pride',
    'Collector Editions',
    'Under ₹199',
    'Under ₹499',
    'Under ₹999',
  ];
}
