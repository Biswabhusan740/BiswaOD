import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Minus, Plus } from 'lucide-angular';
import { LucideAngularModule } from 'lucide-angular';
import { SellerPortalService } from '../services/seller-portal.service';

@Component({
  selector: 'odop-seller-inventory',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideAngularModule],
  template: `
    <div class="si-page">
      <header class="si-head">
        <h1>Inventory &amp; Stock</h1>
        <p>Keep your craft stock accurate so buyers never face cancellations.</p>
      </header>

      <div class="si-table-wrap">
        <table class="si-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>SKU</th>
              <th>Status</th>
              <th>Available Stock</th>
              <th>Quick Adjust</th>
            </tr>
          </thead>
          <tbody>
            @for (p of portal.products(); track p.id) {
              <tr>
                <td>
                  <div class="si-prod">
                    <img [src]="p.image" [alt]="p.title" />
                    <div>
                      <strong>{{ p.title }}</strong>
                      <small>{{ p.category }}</small>
                    </div>
                  </div>
                </td>
                <td>{{ p.sku }}</td>
                <td>
                  <span class="si-pill" [class.low]="p.stock <= p.lowStockThreshold">
                    {{ p.stock === 0 ? 'Out of Stock' : p.stock <= p.lowStockThreshold ? 'Low Stock' : 'Healthy' }}
                  </span>
                </td>
                <td><strong>{{ p.stock }}</strong> units</td>
                <td>
                  <div class="si-adj">
                    <button type="button" (click)="portal.adjustStock(p.id, -1)" aria-label="Decrease stock">
                      <lucide-icon [img]="icons.Minus" [size]="14" />
                    </button>
                    <button type="button" (click)="portal.adjustStock(p.id, 1)" aria-label="Increase stock">
                      <lucide-icon [img]="icons.Plus" [size]="14" />
                    </button>
                    <button type="button" class="si-plus5" (click)="portal.adjustStock(p.id, 5)">+5</button>
                  </div>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .si-page { display: flex; flex-direction: column; gap: 18px; }
    .si-head h1 { margin: 0 0 4px; font-family: var(--font-serif, Georgia, serif); font-size: 26px; color: #581519; }
    .si-head p { margin: 0; font-size: 14px; color: #6B4F45; }
    .si-table-wrap { background: #FFFCF7; border: 1px solid #DDD0BC; border-radius: 14px; overflow-x: auto; }
    .si-table { width: 100%; border-collapse: collapse; font-size: 14px; }
    .si-table th { text-align: left; padding: 14px 16px; border-bottom: 1px solid #DDD0BC; font-size: 12px; color: #6B4F45; text-transform: uppercase; }
    .si-table td { padding: 14px 16px; border-bottom: 1px solid #EEE5D6; }
    .si-prod { display: flex; align-items: center; gap: 12px; }
    .si-prod img { width: 44px; height: 44px; border-radius: 8px; object-fit: cover; }
    .si-prod div { display: flex; flex-direction: column; }
    .si-prod small { color: #6B4F45; font-size: 12px; }
    .si-pill { padding: 3px 10px; border-radius: 999px; font-size: 12px; font-weight: 700; background: #E5ECD9; color: #23633A; }
    .si-pill.low { background: #FCE3D9; color: #B42318; }
    .si-adj { display: flex; align-items: center; gap: 6px; }
    .si-adj button {
      width: 30px; height: 30px; border-radius: 8px; border: 1px solid #DDD0BC;
      background: #F8F2E8; cursor: pointer; display: inline-flex; align-items: center; justify-content: center;
    }
    .si-plus5 { width: auto !important; padding: 0 10px; font-size: 12px; font-weight: 700; color: #581519; }
  `],
})
export class SellerInventoryComponent {
  readonly portal = inject(SellerPortalService);
  readonly icons = { Plus, Minus };
}
