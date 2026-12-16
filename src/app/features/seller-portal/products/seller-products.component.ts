import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CheckCircle2, Clock, Edit3, Eye, Plus, Search, Send } from 'lucide-angular';
import { LucideAngularModule } from 'lucide-angular';
import { ProductLifecycleStatus, SellerPortalService } from '../services/seller-portal.service';

@Component({
  selector: 'odop-seller-products',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, CurrencyPipe, LucideAngularModule],
  template: `
    <div class="sp-page">
      <header class="sp-head">
        <div>
          <h1>My Products</h1>
          <p>Manage your ODOP catalogue, submit drafts for review, and track live listings.</p>
        </div>
        <a routerLink="/seller/products/new" class="sp-btn-primary">
          <lucide-icon [img]="icons.Plus" [size]="17" />
          <span>Add New Product</span>
        </a>
      </header>

      <div class="sp-toolbar">
        <div class="sp-tabs" role="tablist">
          @for (tab of tabs; track tab.value) {
            <button
              type="button"
              [class.active]="activeFilter() === tab.value"
              (click)="activeFilter.set(tab.value)"
            >
              {{ tab.label }}
            </button>
          }
        </div>
        <div class="sp-search">
          <lucide-icon [img]="icons.Search" [size]="16" />
          <input
            type="search"
            placeholder="Filter by name, SKU, or district..."
            [value]="query()"
            (input)="onQuery($event)"
          />
        </div>
      </div>

      <div class="sp-grid">
        @for (product of filteredProducts(); track product.id) {
          <article class="sp-card">
            <div class="sp-card-media">
              <img [src]="product.image" [alt]="product.title" />
              <span class="sp-status" [attr.data-status]="product.status">
                {{ statusLabel(product.status) }}
              </span>
            </div>
            <div class="sp-card-body">
              <div class="sp-sku">{{ product.sku }} · {{ product.district }}</div>
              <h3>{{ product.title }}</h3>
              <p class="sp-cat">{{ product.category }} · {{ product.budgetTier }}</p>

              <div class="sp-price-row">
                <strong>{{ product.price | currency:'INR':'symbol':'1.0-0' }}</strong>
                <span class="sp-mrp">{{ product.mrp | currency:'INR':'symbol':'1.0-0' }}</span>
                <span class="sp-stock" [class.low]="product.stock <= product.lowStockThreshold">
                  Stock: {{ product.stock }}
                </span>
              </div>

              <div class="sp-actions">
                <a [routerLink]="['/seller/products', product.id, 'edit']" class="sp-btn-ghost">
                  <lucide-icon [img]="icons.Edit3" [size]="14" />
                  <span>Edit</span>
                </a>

                @if (product.status === 'draft') {
                  <button
                    type="button"
                    class="sp-btn-accent"
                    (click)="portal.submitProductForReview(product.id)"
                  >
                    <lucide-icon [img]="icons.Send" [size]="14" />
                    <span>Submit</span>
                  </button>
                } @else if (product.status === 'under_review') {
                  <button
                    type="button"
                    class="sp-btn-accent"
                    (click)="portal.approveAndPublishProduct(product.id)"
                  >
                    <lucide-icon [img]="icons.CheckCircle2" [size]="14" />
                    <span>Simulate Approve</span>
                  </button>
                } @else {
                  <span class="sp-live-pill">
                    <lucide-icon [img]="icons.Eye" [size]="14" />
                    <span>{{ product.unitsSold }} sold</span>
                  </span>
                }
              </div>
            </div>
          </article>
        }
      </div>
    </div>
  `,
  styles: [`
    .sp-page {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .sp-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
    }

    .sp-head h1 {
      margin: 0 0 4px;
      font-family: var(--font-serif, Georgia, serif);
      font-size: 26px;
      color: #581519;
    }

    .sp-head p {
      margin: 0;
      font-size: 14px;
      color: #6B4F45;
    }

    .sp-btn-primary {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      height: 42px;
      padding: 0 18px;
      border-radius: 10px;
      background: #581519;
      color: #FFFCF7;
      font-size: 14px;
      font-weight: 600;
      text-decoration: none;
    }

    .sp-toolbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
      flex-wrap: wrap;
    }

    .sp-tabs {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
    }

    .sp-tabs button {
      border: 1px solid #DDD0BC;
      background: #FFFCF7;
      color: #6B4F45;
      padding: 7px 14px;
      border-radius: 999px;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
    }

    .sp-tabs button.active {
      background: #581519;
      border-color: #581519;
      color: #FFFCF7;
    }

    .sp-search {
      display: flex;
      align-items: center;
      gap: 8px;
      height: 38px;
      padding: 0 12px;
      border-radius: 10px;
      border: 1px solid #DDD0BC;
      background: #FFFCF7;
      min-width: 260px;
    }

    .sp-search input {
      border: 0;
      background: transparent;
      outline: none;
      width: 100%;
      font-size: 13px;
    }

    .sp-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 18px;
    }

    .sp-card {
      background: #FFFCF7;
      border: 1px solid #DDD0BC;
      border-radius: 14px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }

    .sp-card-media {
      position: relative;
      height: 180px;
      background: #EEE5D6;
    }

    .sp-card-media img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .sp-status {
      position: absolute;
      top: 10px;
      right: 10px;
      padding: 4px 10px;
      border-radius: 999px;
      font-size: 11px;
      font-weight: 700;
      background: #FFFCF7;
      color: #1E1210;
      border: 1px solid #DDD0BC;
    }

    .sp-status[data-status='published'] {
      background: #E5ECD9;
      color: #23633A;
      border-color: #C2D4A9;
    }

    .sp-status[data-status='under_review'] {
      background: #FFDDA8;
      color: #8A4F04;
      border-color: #E8C082;
    }

    .sp-card-body {
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 6px;
      flex: 1;
    }

    .sp-sku {
      font-size: 11px;
      font-weight: 700;
      color: #8A6D60;
      text-transform: uppercase;
    }

    .sp-card-body h3 {
      margin: 0;
      font-size: 16px;
      color: #1E1210;
      line-height: 1.35;
    }

    .sp-cat {
      margin: 0;
      font-size: 12px;
      color: #6B4F45;
    }

    .sp-price-row {
      display: flex;
      align-items: baseline;
      gap: 8px;
      margin-top: 6px;
      font-size: 15px;
    }

    .sp-mrp {
      font-size: 12px;
      color: #8A6D60;
      text-decoration: line-through;
    }

    .sp-stock {
      margin-left: auto;
      font-size: 12px;
      font-weight: 600;
      color: #23633A;
    }

    .sp-stock.low {
      color: #B42318;
    }

    .sp-actions {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-top: auto;
      padding-top: 12px;
      border-top: 1px solid #EEE5D6;
    }

    .sp-btn-ghost {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 12px;
      border-radius: 8px;
      border: 1px solid #DDD0BC;
      color: #1E1210;
      text-decoration: none;
      font-size: 12px;
      font-weight: 600;
    }

    .sp-btn-accent {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 12px;
      border-radius: 8px;
      border: 0;
      background: #581519;
      color: #FFFCF7;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
    }

    .sp-live-pill {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      font-size: 12px;
      font-weight: 600;
      color: #6B4F45;
    }

    @media (max-width: 1024px) {
      .sp-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    @media (max-width: 640px) {
      .sp-grid {
        grid-template-columns: 1fr;
      }
    }
  `],
})
export class SellerProductsComponent {
  readonly portal = inject(SellerPortalService);
  private readonly route = inject(ActivatedRoute);

  readonly icons = { Plus, Search, Edit3, Send, CheckCircle2, Eye, Clock };
  readonly activeFilter = signal<'all' | ProductLifecycleStatus>('all');
  readonly query = signal(this.route.snapshot.queryParamMap.get('q') ?? '');

  readonly tabs: { label: string; value: 'all' | ProductLifecycleStatus }[] = [
    { label: 'All Products', value: 'all' },
    { label: 'Published', value: 'published' },
    { label: 'Under Review', value: 'under_review' },
    { label: 'Drafts', value: 'draft' },
  ];

  readonly filteredProducts = computed(() => {
    const filter = this.activeFilter();
    const q = this.query().trim().toLowerCase();
    return this.portal.products().filter((p) => {
      if (filter !== 'all' && p.status !== filter) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.district.toLowerCase().includes(q)
      );
    });
  });

  onQuery(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
  }

  statusLabel(status: ProductLifecycleStatus): string {
    switch (status) {
      case 'published':
        return 'Published';
      case 'under_review':
        return 'Under Review';
      case 'draft':
        return 'Draft';
      case 'approved':
        return 'Approved';
      case 'submitted':
        return 'Submitted';
      case 'changes_requested':
        return 'Changes Requested';
    }
  }
}
