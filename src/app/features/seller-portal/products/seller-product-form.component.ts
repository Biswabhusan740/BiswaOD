import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ArrowLeft, CheckCircle2, Save, Send } from 'lucide-angular';
import { LucideAngularModule } from 'lucide-angular';
import { PortalProduct, SellerPortalService } from '../services/seller-portal.service';

@Component({
  selector: 'odop-seller-product-form',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, LucideAngularModule],
  template: `
    <div class="spf-page">
      <div class="spf-top">
        <a routerLink="/seller/products" class="spf-back">
          <lucide-icon [img]="icons.ArrowLeft" [size]="16" />
          <span>Back to My Products</span>
        </a>
        <h1>{{ editingId() ? 'Edit Product' : 'Add New ODOP Product' }}</h1>
        <p>Complete the guided craft listing details. Eligible items automatically qualify for ODOP budget collections.</p>
      </div>

      <form class="spf-form" (submit)="onSubmit($event, true)">
        <section class="spf-card">
          <h2>1. Craft Identity &amp; Origin</h2>
          <div class="spf-grid">
            <label class="spf-field spf-full">
              <span>Product Title *</span>
              <input type="text" required [value]="title()" (input)="title.set(val($event))" placeholder="e.g. Raghurajpur Pattachitra Palm Leaf Etching" />
            </label>

            <label class="spf-field">
              <span>Category *</span>
              <select [value]="category()" (change)="category.set(val($event))">
                <option>Pattachitra &amp; Painting</option>
                <option>Handloom &amp; Textiles</option>
                <option>Terracotta &amp; Pottery</option>
                <option>Dhokra &amp; Metal Craft</option>
                <option>Stone &amp; Wood Carving</option>
                <option>Silver Filigree (Tarakasi)</option>
              </select>
            </label>

            <label class="spf-field">
              <span>Origin District *</span>
              <select [value]="district()" (change)="district.set(val($event))">
                <option>Puri</option>
                <option>Sambalpur</option>
                <option>Cuttack</option>
                <option>Dhenkanal</option>
                <option>Bargarh</option>
                <option>Koraput</option>
              </select>
            </label>

            <label class="spf-field">
              <span>SKU Code</span>
              <input type="text" [value]="sku()" (input)="sku.set(val($event))" placeholder="ODP-PAT-109" />
            </label>

            <label class="spf-field">
              <span>Material</span>
              <input type="text" [value]="material()" (input)="material.set(val($event))" placeholder="Tussar Silk, Natural Pigments" />
            </label>
          </div>
        </section>

        <section class="spf-card">
          <h2>2. Pricing, Stock &amp; Budget Eligibility</h2>
          <div class="spf-grid">
            <label class="spf-field">
              <span>Selling Price (₹) *</span>
              <input type="number" min="1" required [value]="price()" (input)="price.set(num($event))" />
            </label>

            <label class="spf-field">
              <span>MRP (₹) *</span>
              <input type="number" min="1" required [value]="mrp()" (input)="mrp.set(num($event))" />
            </label>

            <label class="spf-field">
              <span>Available Stock *</span>
              <input type="number" min="0" required [value]="stock()" (input)="stock.set(num($event))" />
            </label>

            <div class="spf-field">
              <span>Auto-Detected Budget Tier</span>
              <div class="spf-tier-pill">{{ detectedBudgetTier() }}</div>
            </div>
          </div>

          <label class="spf-check">
            <input type="checkbox" [checked]="giTagged()" (change)="giTagged.set(checked($event))" />
            <span>This product carries an authentic Odisha GI Tag / Artisan Certification</span>
          </label>
        </section>

        <section class="spf-card">
          <h2>3. Craft Story &amp; Dimensions</h2>
          <div class="spf-grid">
            <label class="spf-field spf-full">
              <span>Product Description *</span>
              <textarea rows="3" required [value]="description()" (input)="description.set(val($event))" placeholder="Describe the craft, technique, and care instructions..."></textarea>
            </label>

            <label class="spf-field">
              <span>Dimensions</span>
              <input type="text" [value]="dimensions()" (input)="dimensions.set(val($event))" placeholder="18 × 14 inches" />
            </label>

            <label class="spf-field">
              <span>Weight (grams)</span>
              <input type="number" min="10" [value]="weightGrams()" (input)="weightGrams.set(num($event))" />
            </label>
          </div>
        </section>

        <div class="spf-actions">
          <button type="button" class="spf-btn-ghost" (click)="onSubmit($event, false)">
            <lucide-icon [img]="icons.Save" [size]="16" />
            <span>Save as Draft</span>
          </button>
          <button type="submit" class="spf-btn-primary">
            <lucide-icon [img]="icons.Send" [size]="16" />
            <span>Submit for Catalogue Review</span>
          </button>
        </div>
      </form>
    </div>
  `,
  styles: [`
    .spf-page {
      max-width: 880px;
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .spf-back {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 13px;
      font-weight: 600;
      color: #6B4F45;
      text-decoration: none;
      margin-bottom: 8px;
    }

    .spf-top h1 {
      margin: 0 0 4px;
      font-family: var(--font-serif, Georgia, serif);
      font-size: 26px;
      color: #581519;
    }

    .spf-top p {
      margin: 0;
      font-size: 14px;
      color: #6B4F45;
    }

    .spf-form {
      display: flex;
      flex-direction: column;
      gap: 18px;
    }

    .spf-card {
      background: #FFFCF7;
      border: 1px solid #DDD0BC;
      border-radius: 14px;
      padding: 20px 22px;
    }

    .spf-card h2 {
      margin: 0 0 14px;
      font-family: var(--font-serif, Georgia, serif);
      font-size: 18px;
      color: #581519;
    }

    .spf-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 14px;
    }

    .spf-full {
      grid-column: span 2;
    }

    .spf-field {
      display: flex;
      flex-direction: column;
      gap: 6px;
      font-size: 13px;
      font-weight: 600;
      color: #1E1210;
    }

    .spf-field input,
    .spf-field select,
    .spf-field textarea {
      border: 1px solid #DDD0BC;
      border-radius: 10px;
      background: #F8F2E8;
      padding: 10px 12px;
      font-size: 14px;
      color: #1E1210;
      outline: none;
    }

    .spf-field input:focus,
    .spf-field select:focus,
    .spf-field textarea:focus {
      border-color: #792622;
      background: #FFFCF7;
    }

    .spf-tier-pill {
      height: 40px;
      display: flex;
      align-items: center;
      padding: 0 14px;
      border-radius: 10px;
      background: #E5ECD9;
      color: #23633A;
      font-weight: 700;
      font-size: 13px;
    }

    .spf-check {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-top: 14px;
      font-size: 13px;
      color: #1E1210;
      cursor: pointer;
    }

    .spf-actions {
      display: flex;
      justify-content: flex-end;
      gap: 12px;
    }

    .spf-btn-ghost {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      height: 44px;
      padding: 0 18px;
      border-radius: 10px;
      border: 1px solid #DDD0BC;
      background: #FFFCF7;
      color: #1E1210;
      font-weight: 600;
      cursor: pointer;
    }

    .spf-btn-primary {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      height: 44px;
      padding: 0 20px;
      border-radius: 10px;
      border: 0;
      background: #581519;
      color: #FFFCF7;
      font-weight: 600;
      cursor: pointer;
    }

    @media (max-width: 640px) {
      .spf-grid {
        grid-template-columns: 1fr;
      }

      .spf-full {
        grid-column: span 1;
      }
    }
  `],
})
export class SellerProductFormComponent {
  private readonly portal = inject(SellerPortalService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly icons = { ArrowLeft, Save, Send, CheckCircle2 };
  readonly editingId = signal<string | null>(this.route.snapshot.paramMap.get('id'));

  private readonly existing = this.editingId()
    ? this.portal.products().find((p) => p.id === this.editingId())
    : undefined;

  readonly title = signal(this.existing?.title ?? '');
  readonly category = signal(this.existing?.category ?? 'Pattachitra & Painting');
  readonly district = signal(this.existing?.district ?? 'Puri');
  readonly sku = signal(this.existing?.sku ?? `ODP-NEW-${Math.floor(100 + Math.random() * 899)}`);
  readonly material = signal(this.existing?.material ?? 'Natural Clay & Mineral Pigments');
  readonly price = signal(this.existing?.price ?? 499);
  readonly mrp = signal(this.existing?.mrp ?? 649);
  readonly stock = signal(this.existing?.stock ?? 10);
  readonly giTagged = signal(this.existing?.giTagged ?? true);
  readonly description = signal(this.existing?.description ?? '');
  readonly dimensions = signal(this.existing?.dimensions ?? '12 × 10 inches');
  readonly weightGrams = signal(this.existing?.weightGrams ?? 350);

  readonly detectedBudgetTier = computed<PortalProduct['budgetTier']>(() => {
    const p = this.price();
    if (p <= 199) return 'Under ₹199';
    if (p <= 499) return 'Under ₹499';
    if (p <= 999) return 'Under ₹999';
    return 'Premium';
  });

  val(e: Event): string {
    return (e.target as HTMLInputElement).value;
  }

  num(e: Event): number {
    return Number((e.target as HTMLInputElement).value) || 0;
  }

  checked(e: Event): boolean {
    return (e.target as HTMLInputElement).checked;
  }

  onSubmit(event: Event, submitForReview: boolean): void {
    event.preventDefault();
    const status = submitForReview ? 'under_review' : 'draft';
    const payload = {
      sku: this.sku(),
      title: this.title() || 'Untitled ODOP Craft',
      category: this.category(),
      subCategory: 'Handcrafted',
      district: this.district(),
      price: this.price(),
      mrp: Math.max(this.price(), this.mrp()),
      stock: this.stock(),
      lowStockThreshold: 5,
      status,
      image: this.existing?.image ?? '/images/pattachitra.webp',
      description: this.description() || 'Authentic handcrafted ODOP Odisha product.',
      craftStory: 'Handcrafted by verified Odisha artisans.',
      material: this.material(),
      dimensions: this.dimensions(),
      weightGrams: this.weightGrams(),
      giTagged: this.giTagged(),
      collections: this.detectedBudgetTier() !== 'Premium' ? [this.detectedBudgetTier()] : ['Temple Heritage'],
      budgetTier: this.detectedBudgetTier(),
      variants: this.existing?.variants ?? [],
    } as const;

    const id = this.editingId();
    if (id && this.existing) {
      this.portal.updateProduct(id, payload);
    } else {
      this.portal.addProduct({ ...payload, collections: [...payload.collections], variants: [...payload.variants] });
    }
    this.router.navigate(['/seller/products']);
  }
}
