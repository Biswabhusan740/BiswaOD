import { CurrencyPipe } from '@angular/common'
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { ActivatedRoute, RouterLink } from '@angular/router'
import { ArrowRight, LucideAngularModule, Star } from 'lucide-angular'
import { BEST_SELLER_PRODUCTS, MENS_WEAR_PRODUCTS, NEW_ARRIVAL_PRODUCTS } from '../../core/data/home.data'
import type { Product } from '../../core/models/home.model'
import { PLP_CATALOG } from '../product-listing/services/plp-catalog.data'
import type { PlpProduct } from '../product-listing/models/plp.model'
import { RecentlyViewedService } from '../../shared/services/recently-viewed.service'

const CATALOG = [...BEST_SELLER_PRODUCTS, ...NEW_ARRIVAL_PRODUCTS, ...MENS_WEAR_PRODUCTS]

type ProductDetailItem = Omit<Product, 'category' | 'image'> & {
  category: string
  image: { src: string; alt: string; width?: number; height?: number }
}

function toProductDetailItem(item: PlpProduct): ProductDetailItem {
  return {
    id: item.id,
    title: item.title,
    category: item.category,
    district: item.district,
    sellerName: item.sellerName,
    price: item.price,
    originalPrice: item.originalPrice,
    discountPercent: item.discountPercent,
    rating: item.rating,
    reviewCount: item.reviewCount,
    inStock: item.inStock,
    isNew: item.isNew,
    giVerified: item.giVerified,
    previewOnly: item.previewOnly,
    tags: item.tags,
    facets: {
      ...(item.craft ? { technique: item.craft } : {}),
      ...((item.material ?? item.fabric) ? { material: item.material ?? item.fabric } : {}),
      ...(item.colour ? { colour: item.colour } : {}),
      ...(item.pattern ? { pattern: item.pattern } : {}),
      ...(item.occasion ? { occasion: item.occasion } : {}),
    },
    image: { src: item.image, alt: item.imageAlt },
    description: item.description,
  }
}

@Component({
  selector: 'odop-product-detail-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CurrencyPipe, LucideAngularModule, RouterLink],
  template: `
    <main class="odop-container odop-product-detail" aria-labelledby="product-detail-heading">
      @if (product(); as item) {
        <nav class="odop-breadcrumbs" aria-label="Breadcrumb">
          <a routerLink="/">Home</a><span aria-hidden="true">/</span>
          <a [routerLink]="['/shop', item.category]">{{ categoryLabel(item.category) }}</a>
          <span aria-hidden="true">/</span><span>{{ item.title }}</span>
        </nav>

        <div class="odop-product-detail-grid">
          <div class="odop-product-detail-image">
            <img [src]="item.image.src" [alt]="item.image.alt" [width]="item.image.width" [height]="item.image.height" />
          </div>
          <section class="odop-product-purchase" aria-label="Product information">
            <h1 id="product-detail-heading">{{ item.title }}</h1>
            <p class="odop-product-detail-seller">{{ item.sellerName }}</p>
            @if (item.reviewCount > 0) {
              <p class="odop-product-detail-rating">
                <lucide-icon [img]="Star" [size]="17" aria-hidden="true" />
                {{ item.rating }} <span>({{ item.reviewCount }} reviews)</span>
              </p>
            }
            @if (item.previewOnly) {
              <p class="odop-detail-status">Illustrative catalogue preview — replace with approved product data before launch.</p>
            }
            <div class="odop-product-detail-price">
              <strong>{{ item.price | currency: 'INR' : 'symbol' : '1.0-0' : 'en-IN' }}</strong>
              @if (item.originalPrice) {
                <del>{{ item.originalPrice | currency: 'INR' : 'symbol' : '1.0-0' : 'en-IN' }}</del>
              }
            </div>
            <p class="odop-product-detail-description">{{ item.description }}</p>
            <button class="odop-gold-btn" type="button" [disabled]="!item.inStock" (click)="addToBag(item)">
              {{ added() ? 'Added to preview bag' : item.inStock ? 'Add to Bag' : 'Out of Stock' }}
              <lucide-icon [img]="ArrowRight" [size]="16" aria-hidden="true" />
            </button>
            @if (added()) {
              <p class="odop-detail-status" role="status">This preview bag does not save orders.</p>
            }

            <dl class="odop-product-specifications">
              <div><dt>Artisan / seller</dt><dd>{{ item.sellerName }}</dd></div>
              <div><dt>District</dt><dd>{{ item.district }}</dd></div>
              @for (attribute of attributes(item); track attribute[0]) {
                <div><dt>{{ attribute[0] }}</dt><dd>{{ attribute[1] }}</dd></div>
              }
              @if (item.giVerified) {
                <div><dt>Authenticity</dt><dd>GI heritage product</dd></div>
              }
            </dl>
          </section>
        </div>
      } @else {
        <section class="odop-plp-empty">
          <h1>This piece is not in the current preview catalogue.</h1>
          <a class="odop-gold-btn" routerLink="/">Return to ODOP Odisha</a>
        </section>
      }
    </main>
  `,
})
export class ProductDetailPageComponent {
  private readonly route = inject(ActivatedRoute)
  private readonly recentlyViewed = inject(RecentlyViewedService)
  readonly product = signal<ProductDetailItem | undefined>(undefined)
  readonly added = signal(false)
  readonly Star = Star
  readonly ArrowRight = ArrowRight

  constructor() {
    this.route.paramMap.pipe(takeUntilDestroyed()).subscribe(params => {
      const slug = params.get('slug')
      const catalogProduct = CATALOG.find(item => item.id === slug)
      const listingProduct = PLP_CATALOG.find(item => item.slug === slug)
      const product = catalogProduct ?? (listingProduct ? toProductDetailItem(listingProduct) : undefined)
      this.product.set(product)
      if (catalogProduct) this.recentlyViewed.record(catalogProduct.id)
      this.added.set(false)
    })
  }

  categoryLabel(category: string): string {
    switch (category) {
      case 'clothing':
        return 'Clothing'
      case 'handicrafts':
        return 'Handicrafts'
      case 'jewellery':
        return 'Jewellery'
      default:
        return 'Home & Living'
    }
  }

  attributes(item: ProductDetailItem): [string, string][] {
    return Object.entries(item.facets ?? {}).map(([key, value]) => [
      key.replace(/([A-Z])/g, ' $1').replace(/^./, char => char.toUpperCase()),
      value,
    ])
  }

  addToBag(item: ProductDetailItem): void {
    if (item.inStock) this.added.set(true)
  }
}
