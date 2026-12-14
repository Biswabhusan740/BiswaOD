import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core'
import { RouterLink } from '@angular/router'
import { ArrowRight, Building2, CheckCircle2, Globe, LucideAngularModule, MapPin, Palette, Search, Truck, X } from 'lucide-angular'
import {
  DIRECTORY_PROFILES,
  DirectoryCategoryId,
  ODISHA_DISTRICTS,
  ODOP_PRODUCT_CATEGORIES,
} from '../seller/models/stakeholder.data'

const DIR_CATEGORIES: { id: DirectoryCategoryId; label: string; icon: typeof Palette }[] = [
  { id: 'artisan', label: 'Artisan', icon: Palette },
  { id: 'manufacturer', label: 'Manufacturer', icon: Building2 },
  { id: 'wholesaler', label: 'Wholesaler', icon: Truck },
  { id: 'exporter', label: 'Exporter', icon: Globe },
]

@Component({
  selector: 'odop-stakeholder-directory',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, LucideAngularModule],
  template: `
    <main class="sd-page">
      <section class="sd-hero">
        <div class="sd-container">
          <p class="sd-eyebrow">ODOP STAKEHOLDER DIRECTORY</p>
          <h1>Discover Odisha's <em>Makers &amp; Businesses.</em></h1>
          <p class="sd-lead">Explore stakeholders across Odisha's districts and product categories.</p>

          <div class="sd-cat-row" role="tablist" aria-label="Directory stakeholder category">
            @for (cat of categories; track cat.id) {
              <button
                type="button"
                role="tab"
                class="sd-cat-btn"
                [class.is-active]="selectedCategory() === cat.id"
                [attr.aria-selected]="selectedCategory() === cat.id"
                (click)="selectedCategory.set(cat.id)"
              >
                <lucide-icon [img]="cat.icon" [size]="18" aria-hidden="true" />
                <span>{{ cat.label }}</span>
              </button>
            }
          </div>
        </div>
      </section>

      <section class="sd-content">
        <div class="sd-container">
          <div class="sd-filter-bar">
            <div class="sd-filter-field">
              <label for="sd-district">District</label>
              <select id="sd-district" [value]="district()" (change)="district.set($any($event.target).value)">
                <option value="">All districts</option>
                @for (d of districts; track d) {
                  <option [value]="d">{{ d }}</option>
                }
              </select>
            </div>

            <div class="sd-filter-field">
              <label for="sd-product">Product category</label>
              <select id="sd-product" [value]="productCategory()" (change)="productCategory.set($any($event.target).value)">
                <option value="">All products</option>
                @for (p of productCategories; track p) {
                  <option [value]="p">{{ p }}</option>
                }
              </select>
            </div>

            <div class="sd-filter-field">
              <label for="sd-status">Registration status</label>
              <select id="sd-status" [value]="status()" (change)="status.set($any($event.target).value)">
                <option value="">All statuses</option>
                <option value="Verified">Verified</option>
                <option value="Registered">Registered</option>
              </select>
            </div>

            <div class="sd-filter-field sd-filter-field--search">
              <label for="sd-search">Business name</label>
              <div class="sd-search-input">
                <lucide-icon [img]="Search" [size]="16" aria-hidden="true" />
                <input
                  id="sd-search"
                  type="text"
                  [value]="query()"
                  (input)="query.set($any($event.target).value)"
                  placeholder="Search by name or business..."
                />
              </div>
            </div>

            @if (hasFilters()) {
              <button type="button" class="sd-clear-btn" (click)="clearFilters()">
                <lucide-icon [img]="X" [size]="15" aria-hidden="true" />
                <span>Clear</span>
              </button>
            }
          </div>

          <p class="sd-results-count">
            Showing <strong>{{ filteredProfiles().length }}</strong> {{ selectedCategory() }} profile(s)
          </p>

          @if (filteredProfiles().length === 0) {
            <div class="sd-empty">
              <h3>No matching stakeholders found</h3>
              <p>Try clearing your filters or selecting another stakeholder category.</p>
              <button type="button" class="sd-clear-btn" (click)="clearFilters()">Reset Filters</button>
            </div>
          } @else {
            <div class="sd-grid">
              @for (item of filteredProfiles(); track item.id) {
                <article class="sd-card">
                  <div class="sd-card-media">
                    <img [src]="item.image" [alt]="item.name" loading="lazy" />
                    <span class="sd-status-badge" [class.is-verified]="item.status === 'Verified'">
                      <lucide-icon [img]="CheckCircle2" [size]="13" aria-hidden="true" />
                      {{ item.status }}
                    </span>
                  </div>
                  <div class="sd-card-body">
                    <p class="sd-card-kicker">{{ item.category.toUpperCase() }} · SAMPLE PROFILE</p>
                    <h3>{{ item.name }}</h3>
                    <p class="sd-card-biz">{{ item.businessName }}</p>
                    <p class="sd-card-meta">
                      <lucide-icon [img]="MapPin" [size]="14" aria-hidden="true" />
                      <span>{{ item.district }}, Odisha • {{ item.productCategory }}</span>
                    </p>
                    <div class="sd-card-actions">
                      <a class="sd-view-btn" [routerLink]="['/directory', item.id]">
                        <span>View Profile</span>
                        <lucide-icon [img]="ArrowRight" [size]="16" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              }
            </div>
          }
        </div>
      </section>
    </main>
  `,
})
export class StakeholderDirectoryComponent {
  readonly ArrowRight = ArrowRight
  readonly CheckCircle2 = CheckCircle2
  readonly MapPin = MapPin
  readonly Search = Search
  readonly X = X

  readonly categories = DIR_CATEGORIES
  readonly districts = ODISHA_DISTRICTS
  readonly productCategories = ODOP_PRODUCT_CATEGORIES

  readonly selectedCategory = signal<DirectoryCategoryId>('artisan')
  readonly district = signal('')
  readonly productCategory = signal('')
  readonly status = signal('')
  readonly query = signal('')

  readonly hasFilters = computed(
    () => Boolean(this.district() || this.productCategory() || this.status() || this.query().trim())
  )

  readonly filteredProfiles = computed(() => {
    const cat = this.selectedCategory()
    const dist = this.district()
    const prod = this.productCategory()
    const st = this.status()
    const q = this.query().trim().toLowerCase()

    return DIRECTORY_PROFILES.filter((p) => {
      if (p.category !== cat) return false
      if (dist && p.district !== dist) return false
      if (prod && p.productCategory !== prod) return false
      if (st && p.status !== st) return false
      if (q && !p.name.toLowerCase().includes(q) && !p.businessName.toLowerCase().includes(q)) return false
      return true
    })
  })

  clearFilters(): void {
    this.district.set('')
    this.productCategory.set('')
    this.status.set('')
    this.query.set('')
  }
}
