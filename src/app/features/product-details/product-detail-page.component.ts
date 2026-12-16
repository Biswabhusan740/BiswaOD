import { CurrencyPipe } from '@angular/common'
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { ActivatedRoute, Router, RouterLink } from '@angular/router'
import { CheckoutService } from '../../shared/services/checkout.service'
import { CartService } from '../../shared/services/cart.service'
import { BuyerAuthModalService } from '../../shared/services/buyer-auth-modal.service'
import {
  ArrowRight,
  Check,
  ChevronRight,
  CreditCard,
  Expand,
  Headphones,
  Heart,
  Landmark,
  MapPin,
  Minus,
  Plus,
  RotateCcw,
  Share2,
  ShieldCheck,
  ShoppingCart,
  Star,
  Tag,
  Truck,
  X,
  Zap,
  LucideAngularModule,
} from 'lucide-angular'
import { BEST_SELLER_PRODUCTS, MENS_WEAR_PRODUCTS, NEW_ARRIVAL_PRODUCTS } from '../../core/data/home.data'
import { PLP_CATALOG } from '../product-listing/services/plp-catalog.data'
import type { PlpProduct } from '../product-listing/models/plp.model'
import { PlpProductCardComponent } from '../product-listing/components/plp-product-card/plp-product-card.component'
import { RecentlyViewedService } from '../../shared/services/recently-viewed.service'

interface PdpViewModel {
  id: string
  slug: string
  title: string
  sellerName: string
  district: string
  category: string
  price: number
  originalPrice?: number
  rating: number
  reviewCount: number
  inStock: boolean
  giVerified: boolean
  isBestseller: boolean
  material: string
  description: string
  images: string[]
}

const COLOUR_VARIANTS = [
  { name: 'Maroon Red', image: '/images/ikat.webp' },
  { name: 'Charcoal Black', image: '/images/artisan-stage-weaving.jpg' },
  { name: 'Royal Blue', image: '/images/pattachitra.webp' },
  { name: 'Deep Magenta', image: '/images/artisan-stage-creation.jpg' },
]

@Component({
  selector: 'odop-product-detail-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CurrencyPipe, LucideAngularModule, PlpProductCardComponent, RouterLink],
  template: `
    <main class="pdp-page" id="pdp-main" tabindex="-1">
      <div class="pdp-container">
        @if (product(); as item) {
          <!-- Breadcrumb -->
          <nav class="pdp-breadcrumb" aria-label="Breadcrumb">
            <a routerLink="/">Home</a>
            <lucide-icon [img]="ChevronRight" [size]="12" aria-hidden="true" />
            <a routerLink="/women">Women</a>
            <lucide-icon [img]="ChevronRight" [size]="12" aria-hidden="true" />
            <a routerLink="/women/sarees">Sarees</a>
            <lucide-icon [img]="ChevronRight" [size]="12" aria-hidden="true" />
            <span class="is-current">{{ item.title }}</span>
          </nav>

          <!-- Premium Mega Offers Carousel -->
          <section
            class="pdp-mega-carousel"
            aria-label="ODOP Mega Offers"
            (mouseenter)="megaPaused.set(true)"
            (mouseleave)="megaPaused.set(false)"
          >
            <!-- Left (22%): Burgundy Gradually Fading Right + Mega Sale -->
            <div class="pdp-mega-brand">
              <strong class="pdp-mega-title">MEGA SALE</strong>
              <span class="pdp-mega-sub">On Special Collection</span>
            </div>

            <!-- Middle (38%) + Right (40%): Active Slide -->
            @if (activeMegaSlide(); as slide) {
              <div class="pdp-mega-slide" [class]="slide.theme">
                <div class="pdp-mega-copy">
                  <h2 class="pdp-mega-collection">{{ slide.collection }}</h2>
                  <div class="pdp-mega-price-line">
                    <span class="pdp-mega-starting">Starting at</span>
                    <strong class="pdp-mega-price">{{ slide.price }}</strong>
                  </div>
                  <a class="pdp-mega-cta" [routerLink]="slide.route">
                    Shop Now
                    <lucide-icon [img]="ArrowRight" [size]="14" aria-hidden="true" />
                  </a>
                </div>

                <div class="pdp-mega-media">
                  <img [src]="slide.image" [alt]="slide.alt" />
                </div>
              </div>
            }

            <!-- Controls & 7 Dots -->
            <div class="pdp-mega-controls">
              <button type="button" class="pdp-mega-nav" aria-label="Previous offer" (click)="prevMegaSlide()">‹</button>
              <div class="pdp-mega-dots" role="tablist" aria-label="Offer slides">
                @for (s of megaSlides; track s.collection; let i = $index) {
                  <button
                    type="button"
                    class="pdp-mega-dot"
                    [class.is-active]="megaIdx() === i"
                    [attr.aria-label]="'Slide ' + (i + 1)"
                    (click)="megaIdx.set(i)"
                  ></button>
                }
              </div>
              <button type="button" class="pdp-mega-nav" aria-label="Next offer" (click)="nextMegaSlide()">›</button>
            </div>
          </section>

          <!-- 3-Column Purchase Layout (40% / 34% / 26%) -->
          <section class="pdp-purchase-grid" aria-label="Product purchase section">
            <!-- LEFT (40%): Product Gallery -->
            <div class="pdp-gallery">
              <div class="pdp-thumbs" role="tablist" aria-label="Product images">
                @for (imgUrl of item.images; track imgUrl + $index; let i = $index) {
                  <button
                    type="button"
                    class="pdp-thumb-btn"
                    [class.is-active]="activeImgIdx() === i"
                    [attr.aria-selected]="activeImgIdx() === i"
                    (click)="activeImgIdx.set(i)"
                  >
                    <img [src]="imgUrl" [alt]="item.title + ' view ' + (i + 1)" />
                  </button>
                }
              </div>

              <div class="pdp-main-media-wrap">
                <div class="pdp-main-media">
                  <img
                    class="pdp-main-img"
                    [src]="item.images[activeImgIdx()]"
                    [alt]="item.title"
                  />

                  <div class="pdp-media-actions">
                    <button
                      type="button"
                      class="pdp-media-btn"
                      [class.is-wishlisted]="wishlisted()"
                      [attr.aria-label]="wishlisted() ? 'Remove from Wishlist' : 'Add to Wishlist'"
                      (click)="wishlisted.set(!wishlisted())"
                    >
                      <lucide-icon [img]="Heart" [size]="18" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      class="pdp-media-btn"
                      aria-label="Expand image gallery"
                      (click)="lightboxOpen.set(true)"
                    >
                      <lucide-icon [img]="Expand" [size]="18" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      class="pdp-media-btn"
                      [attr.aria-label]="shareCopied() ? 'Link copied' : 'Share product link'"
                      [title]="shareCopied() ? 'Link copied!' : 'Share'"
                      (click)="shareProduct(item.title)"
                    >
                      <lucide-icon [img]="Share2" [size]="18" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div class="pdp-dots" aria-hidden="true">
                  @for (imgUrl of item.images; track $index; let i = $index) {
                    <span class="pdp-dot" [class.is-active]="activeImgIdx() === i"></span>
                  }
                </div>
              </div>
            </div>

            <!-- MIDDLE (34%): Open Purchase Information -->
            <div class="pdp-info-col">
              <div class="pdp-top-meta">
                @if (item.isBestseller) {
                  <span class="pdp-bestseller">Bestseller</span>
                }
                <a class="pdp-seller-link" routerLink="/stakeholders">{{ item.sellerName }}</a>
              </div>

              <div class="pdp-title-row">
                <h1 class="pdp-title">{{ item.title }}</h1>
              </div>

              <div class="pdp-attrs-wrap">
                <p class="pdp-attrs" [class.is-expanded]="descExpanded()">
                  Handwoven in {{ item.district }}, Odisha using {{ item.material.toLowerCase() }} threads, this authentic ODOP heirloom saree features intricate traditional motifs, a lustrous drape, and fine artisan-finished borders crafted for festive and ceremonial wear.
                </p>
                <button type="button" class="pdp-more-btn" (click)="descExpanded.set(!descExpanded())">
                  {{ descExpanded() ? 'Less' : 'More' }}
                </button>
              </div>

              @if (item.reviewCount > 0) {
                <a class="pdp-rating-row" href="#pdp-tabs-section" (click)="activeTab.set('Reviews')">
                  <lucide-icon [img]="Star" [size]="15" class="pdp-star" aria-hidden="true" />
                  <strong>{{ item.rating }}</strong>
                  <span>({{ item.reviewCount }} reviews)</span>
                  <span class="pdp-sep">|</span>
                  <span>286+ bought recently</span>
                </a>
              }

              <!-- Colour Selection (Moved Up) -->
              <div class="pdp-section-block">
                <p class="pdp-label">Colour: <strong>{{ selectedColour().name }}</strong></p>
                <div class="pdp-swatches">
                  @for (sw of colourVariants; track sw.name) {
                    <button
                      type="button"
                      class="pdp-swatch"
                      [class.is-active]="selectedColour().name === sw.name"
                      [attr.aria-label]="'Select colour ' + sw.name"
                      (click)="selectedColour.set(sw)"
                    >
                      <img [src]="sw.image" [alt]="sw.name" />
                      @if (selectedColour().name === sw.name) {
                        <span class="pdp-swatch-check"><lucide-icon [img]="Check" [size]="11" /></span>
                      }
                    </button>
                  }
                </div>
              </div>

              <!-- Size & Measurements -->
              <div class="pdp-section-block">
                <div class="pdp-size-head">
                  <p class="pdp-label">Size: <strong>Free Size</strong></p>
                  <button type="button" class="pdp-link-btn" (click)="sizeGuideOpen.set(true)">Size Guide</button>
                </div>
                <div class="pdp-measure-box">
                  Saree: 5.5 m &nbsp;|&nbsp; Blouse Piece: 0.8 m &nbsp;|&nbsp; Total: 6.3 m
                </div>
              </div>

              <!-- Quantity Selector -->
              <div class="pdp-qty-row">
                <span class="pdp-label">Quantity:</span>
                <div class="pdp-qty-ctrl" role="group" aria-label="Quantity">
                  <button type="button" [disabled]="qty() <= 1" aria-label="Decrease quantity" (click)="qty.set(qty() - 1)">
                    <lucide-icon [img]="Minus" [size]="15" />
                  </button>
                  <span>{{ qty() }}</span>
                  <button type="button" [disabled]="qty() >= 10" aria-label="Increase quantity" (click)="qty.set(qty() + 1)">
                    <lucide-icon [img]="Plus" [size]="15" />
                  </button>
                </div>
              </div>

              <!-- Price Block (Moved Down) -->
              <div class="pdp-price-block">
                <div class="pdp-price-row">
                  <span class="pdp-price">{{ item.price | currency:'INR':'symbol':'1.0-0':'en-IN' }}</span>
                  @if (item.originalPrice && item.originalPrice > item.price) {
                    <span class="pdp-mrp">{{ item.originalPrice | currency:'INR':'symbol':'1.0-0':'en-IN' }}</span>
                    <span class="pdp-discount">{{ discountPct() }}% OFF</span>
                  }
                </div>
                <p class="pdp-tax-note">Inclusive of all taxes</p>
              </div>

              <!-- Primary Purchase Actions -->
              <div class="pdp-cta-row">
                <button type="button" class="pdp-btn-cart" [disabled]="!item.inStock" (click)="handleAddToCart()">
                  <lucide-icon [img]="ShoppingCart" [size]="19" aria-hidden="true" />
                  <span>{{ added() ? 'Added to Cart' : (item.inStock ? 'Add to Cart' : 'Out of Stock') }}</span>
                </button>
                <button type="button" class="pdp-btn-buy" [disabled]="!item.inStock" (click)="handleBuyNow(item.slug)">
                  <lucide-icon [img]="Zap" [size]="19" aria-hidden="true" />
                  <span>Buy Now</span>
                </button>
              </div>
            </div>

            <!-- RIGHT (28%): Open Independent Purchase Assistance (No Enclosing Cards) -->
            <aside class="pdp-right-col purchase-assistance" aria-label="Offers and delivery">
              <!-- Wow Deal: Best Seller Price -->
              <div class="pdp-wow-deal">
                <div class="pdp-wow-head">
                  <span class="pdp-wow-badge">WOW DEAL</span>
                  <span class="pdp-wow-title">Best Seller Lowest Price</span>
                </div>
                <div class="pdp-wow-row">
                  <div>
                    <strong class="pdp-wow-seller">{{ item.sellerName || 'Utkal Heritage Crafts' }}</strong>
                    <span class="pdp-wow-meta">★ {{ item.rating }} · Lowest price among 3 ODOP sellers</span>
                  </div>
                  <div class="pdp-wow-price-col">
                    <strong class="pdp-wow-price">{{ item.price | currency:'INR':'symbol':'1.0-0':'en-IN' }}</strong>
                    <span class="pdp-wow-tag">Best Price</span>
                  </div>
                </div>
              </div>

              <!-- WOW Offers -->
              <section class="pdp-assist-sec">
                <div class="pdp-assist-head">
                  <div class="pdp-assist-title">
                    <lucide-icon [img]="Tag" [size]="20" class="pdp-assist-icon" aria-hidden="true" />
                    <h2>WOW Offers</h2>
                  </div>
                  <button type="button" class="pdp-link-arrow" (click)="activeModal.set('bank')">
                    View All Offers
                    <lucide-icon [img]="ArrowRight" [size]="14" aria-hidden="true" />
                  </button>
                </div>

                <div class="bank-offer-row">
                  <div class="pdp-mini-card pdp-mini-card--navy" aria-hidden="true">
                    <span class="pdp-mini-bank">HDFC BANK</span>
                    <span class="pdp-mini-chip"></span>
                    <span class="pdp-mini-brand">VISA</span>
                  </div>
                  <div class="pdp-offer-copy">
                    <strong>10% Instant Discount*</strong>
                    <span>On eligible HDFC Credit Cards</span>
                    <button type="button" class="pdp-offer-link" (click)="activeModal.set('bank')">Offer Details +</button>
                  </div>
                  <button type="button" class="pdp-plus-btn" aria-label="View HDFC offer details" (click)="activeModal.set('bank')">
                    <lucide-icon [img]="Plus" [size]="20" aria-hidden="true" />
                  </button>
                </div>

                <div class="bank-offer-row">
                  <div class="pdp-mini-card pdp-mini-card--rust" aria-hidden="true">
                    <span class="pdp-mini-bank">ICICI BANK</span>
                    <span class="pdp-mini-chip"></span>
                    <span class="pdp-mini-brand">RuPay</span>
                  </div>
                  <div class="pdp-offer-copy">
                    <strong>5% Instant Discount*</strong>
                    <span>On eligible ICICI Debit Cards</span>
                    <button type="button" class="pdp-offer-link" (click)="activeModal.set('bank')">Offer Details +</button>
                  </div>
                  <button type="button" class="pdp-plus-btn" aria-label="View ICICI offer details" (click)="activeModal.set('bank')">
                    <lucide-icon [img]="Plus" [size]="20" aria-hidden="true" />
                  </button>
                </div>
              </section>

              <hr class="pdp-assist-hr" />

              <!-- Easy EMI Options -->
              <section class="pdp-assist-sec">
                <div class="pdp-assist-head">
                  <div class="pdp-assist-title">
                    <lucide-icon [img]="Landmark" [size]="20" class="pdp-assist-icon" aria-hidden="true" />
                    <h2>Easy EMI Options</h2>
                  </div>
                  <button type="button" class="pdp-link-arrow" (click)="activeModal.set('emi')">
                    View EMI Plans
                    <lucide-icon [img]="ArrowRight" [size]="14" aria-hidden="true" />
                  </button>
                </div>
                <p class="pdp-assist-sub">Explore flexible monthly instalments</p>
              </section>

              <hr class="pdp-assist-hr" />

              <!-- Delivery Details -->
              <section class="pdp-assist-sec">
                <div class="pdp-assist-title pdp-assist-title--mb">
                  <lucide-icon [img]="Truck" [size]="20" class="pdp-assist-icon" aria-hidden="true" />
                  <h2>Delivery Details</h2>
                </div>

                <div class="pdp-pin-box">
                  <lucide-icon [img]="MapPin" [size]="18" class="pdp-pin-icon" aria-hidden="true" />
                  <input
                    type="text"
                    maxlength="6"
                    placeholder="Enter 6-digit PIN code"
                    [value]="pinInput()"
                    (input)="pinInput.set($any($event.target).value)"
                  />
                  <button type="button" (click)="checkPin()">Check</button>
                </div>

                @if (pinStatus()) {
                  <p class="pdp-pin-result" [class.is-error]="pinError()">{{ pinStatus() }}</p>
                }

                <div class="pdp-deliv-rows">
                  <p><lucide-icon [img]="Truck" [size]="17" aria-hidden="true" /> Check estimated delivery date and charges</p>
                  <p><lucide-icon [img]="ShieldCheck" [size]="17" aria-hidden="true" /> Check cash on delivery availability</p>
                </div>
              </section>
            </aside>
          </section>

          <!-- Product Information Tabs -->
          <section class="pdp-tabs-section" id="pdp-tabs-section" aria-label="Product details tabs">
            <div class="pdp-tabs-bar" role="tablist">
              @for (t of tabs; track t) {
                <button
                  type="button"
                  role="tab"
                  [class.is-active]="activeTab() === t"
                  [attr.aria-selected]="activeTab() === t"
                  (click)="activeTab.set(t)"
                >
                  {{ t }}
                </button>
              }
            </div>

            @switch (activeTab()) {
              @case ('Description') {
                <div class="pdp-overview-grid">
                  <div class="pdp-overview-col">
                    <h3>About this Product</h3>
                    <p>{{ item.description }}</p>
                  </div>
                  <div class="pdp-overview-col">
                    <h3>Product Highlights</h3>
                    <ul class="pdp-highlights">
                      <li><span>Fabric</span><strong>{{ item.material }}</strong></li>
                      <li><span>Weave</span><strong>Handwoven Odisha Craft</strong></li>
                      <li><span>Saree Length</span><strong>5.5 m + 0.8 m Blouse Piece</strong></li>
                      <li><span>Origin</span><strong>{{ item.district }}, Odisha</strong></li>
                    </ul>
                  </div>
                  <div class="pdp-craft-card">
                    <img src="/images/artisan-stage-weaving.jpg" alt="Handloom artisan weaving" />
                    <div>
                      <h3>The Craft Behind Your Saree</h3>
                      <p>Woven on traditional pit looms by master artisans of {{ item.district }}, preserving centuries-old Odisha textile heritage.</p>
                    </div>
                  </div>
                </div>
              }

              @case ('Product Highlights') {
                <div class="pdp-tab-panel">
                  <ul class="pdp-spec-grid">
                    <li><span>Fabric</span><strong>{{ item.material }}</strong></li>
                    <li><span>Weaving Technique</span><strong>Traditional Handloom</strong></li>
                    <li><span>Saree Length</span><strong>5.5 metres</strong></li>
                    <li><span>Blouse Piece</span><strong>0.8 metres (Unstitched)</strong></li>
                    <li><span>Occasion</span><strong>Festive, Wedding, Traditional</strong></li>
                    <li><span>Care Instructions</span><strong>Dry Clean Only</strong></li>
                  </ul>
                </div>
              }

              @case ('Specifications') {
                <div class="pdp-tab-panel">
                  <ul class="pdp-spec-grid">
                    <li><span>Product Name</span><strong>{{ item.title }}</strong></li>
                    <li><span>Brand / Seller</span><strong>{{ item.sellerName }}</strong></li>
                    <li><span>Category</span><strong>Women's Sarees</strong></li>
                    <li><span>Material</span><strong>{{ item.material }}</strong></li>
                    <li><span>Selected Colour</span><strong>{{ selectedColour().name }}</strong></li>
                    <li><span>Saree Width</span><strong>1.15 metres</strong></li>
                    <li><span>District of Origin</span><strong>{{ item.district }}, Odisha</strong></li>
                    <li><span>GI Recognition</span><strong>{{ item.giVerified ? 'GI Certified' : 'ODOP Verified' }}</strong></li>
                  </ul>
                </div>
              }

              @case ('Ratings & Reviews') {
                <div class="pdp-tab-panel pdp-reviews-panel">
                  <div class="pdp-rev-header">
                    <h3>Ratings &amp; Reviews</h3>
                    <button type="button" class="pdp-write-rev-btn" (click)="writeReviewOpen.set(true)">
                      <span>Write a Review</span>
                    </button>
                  </div>

                  <div class="pdp-rev-summary-grid">
                    <div class="pdp-rev-score">
                      <strong>{{ item.rating }} ★</strong>
                      <span>{{ item.reviewCount }} ratings</span>
                      <span>{{ item.reviewCount }} reviews</span>
                    </div>
                    <div class="pdp-rev-bars">
                      @for (bar of ratingBars; track bar.star) {
                        <div class="pdp-rev-bar-row">
                          <span>{{ bar.star }} ★</span>
                          <div class="pdp-rev-track"><div class="pdp-rev-fill" [style.width.%]="bar.pct"></div></div>
                          <span>{{ bar.pct }}%</span>
                        </div>
                      }
                    </div>
                  </div>

                  <div class="pdp-cust-photos-sec">
                    <div class="pdp-cust-photos-head">
                      <h4>Customer Photos</h4>
                      <button type="button" class="pdp-link-arrow" (click)="lightboxOpen.set(true)">View all photos →</button>
                    </div>
                    <div class="pdp-cust-photos-grid">
                      @for (photo of customerPhotos; track photo) {
                        <img [src]="photo" alt="Customer review photo" class="pdp-cust-photo" (click)="lightboxOpen.set(true)" />
                      }
                    </div>
                  </div>

                  <div class="pdp-review-list">
                    @for (rev of visibleReviews(); track rev.title) {
                      <article class="pdp-review-item">
                        <div class="pdp-review-top">
                          <span class="pdp-rev-pill">{{ rev.rating }} ★</span>
                          <strong>{{ rev.title }}</strong>
                        </div>
                        <p>{{ rev.body }}</p>
                        @if (rev.photos.length > 0) {
                          <div class="pdp-rev-item-photos">
                            @for (rp of rev.photos; track rp) {
                              <img [src]="rp" alt="Review proof photo" />
                            }
                          </div>
                        }
                        <div class="review-metadata">
                          <strong>{{ rev.author }}</strong>
                          @if (rev.verified) {
                            <span class="verified-purchase">✓ Verified Purchase</span>
                          }
                          <span>· {{ rev.date }}</span>
                        </div>
                        <div class="pdp-rev-actions-row">
                          <button type="button" class="pdp-rev-act-btn">Helpful ({{ rev.helpful }})</button>
                          <button type="button" class="pdp-rev-act-btn">Report</button>
                        </div>
                      </article>
                    }
                  </div>

                  @if (!showAllReviews() && allReviews.length > 2) {
                    <button type="button" class="pdp-view-all-rev" (click)="showAllReviews.set(true)">
                      View All {{ item.reviewCount }} Reviews
                      <lucide-icon [img]="ArrowRight" [size]="18" aria-hidden="true" />
                    </button>
                  }
                </div>
              }

              @case ('Questions & Answers') {
                <div class="pdp-tab-panel pdp-qa-list">
                  <div class="pdp-qa-item">
                    <strong>Q: Is the blouse piece included with this saree?</strong>
                    <p>A: Yes, an unstitched 0.8 metre matching blouse piece is included (6.3 metres total length).</p>
                  </div>
                  <div class="pdp-qa-item">
                    <strong>Q: How should I wash and maintain the saree?</strong>
                    <p>A: Dry clean only is recommended to preserve the natural silk sheen and handwoven motifs.</p>
                  </div>
                </div>
              }

              @case ('Seller Info') {
                <div class="pdp-tab-panel pdp-seller-panel">
                  <h3>{{ item.sellerName }}</h3>
                  <p>Verified ODOP Artisan &amp; Handloom Seller · {{ item.district }}, Odisha</p>
                  <a class="pdp-link-btn" routerLink="/stakeholders">View Seller Profile →</a>
                </div>
              }

              @case ('Policies') {
                <div class="pdp-tab-panel pdp-qa-list">
                  <div class="pdp-qa-item">
                    <strong>Return &amp; Refund Policy</strong>
                    <p>Easy 7-day return for unused products with original tags and handloom weave intact.</p>
                  </div>
                  <div class="pdp-qa-item">
                    <strong>Handloom Authenticity</strong>
                    <p>Slight natural variations in weave or motif are a hallmark of genuine handloom craftsmanship.</p>
                  </div>
                </div>
              }
            }
          </section>

          <!-- Similar Products -->
          <section class="pdp-similar-section" aria-label="Similar products">
            <h2 class="pdp-section-heading">Similar Products You May Like</h2>
            <div class="pdp-similar-grid">
              @for (rec of similarProducts(); track rec.id) {
                <odop-plp-product-card [product]="rec" />
              }
            </div>
          </section>
        }
      </div>

      <!-- Lightbox / Info Modals -->
      @if (lightboxOpen() && product(); as item) {
        <div class="pdp-modal-backdrop" (click)="lightboxOpen.set(false)">
          <div class="pdp-lightbox" (click)="$event.stopPropagation()">
            <button type="button" class="pdp-modal-close" aria-label="Close gallery" (click)="lightboxOpen.set(false)">
              <lucide-icon [img]="X" [size]="20" />
            </button>
            <img [src]="item.images[activeImgIdx()]" [alt]="item.title" />
          </div>
        </div>
      }

      @if (writeReviewOpen() && product(); as item) {
        <div class="pdp-modal-backdrop" (click)="writeReviewOpen.set(false)">
          <div class="pdp-info-modal pdp-review-modal" (click)="$event.stopPropagation()">
            <div class="pdp-modal-head">
              <h3>Write a Review</h3>
              <button type="button" class="pdp-modal-close" aria-label="Close" (click)="writeReviewOpen.set(false)">
                <lucide-icon [img]="X" [size]="18" />
              </button>
            </div>
            <div class="pdp-rev-modal-prod">
              <img [src]="item.images[0]" [alt]="item.title" />
              <div>
                <strong>{{ item.title }}</strong>
                <span>{{ selectedColour().name }}</span>
              </div>
            </div>
            <div class="pdp-rev-form">
              <label>Rating</label>
              <div class="pdp-rev-stars">
                @for (s of [1, 2, 3, 4, 5]; track s) {
                  <button type="button" [class.is-on]="newReviewRating() >= s" (click)="newReviewRating.set(s)">★</button>
                }
              </div>
              <label for="rev-title">Review Title</label>
              <input id="rev-title" type="text" placeholder="Summarize your experience" [value]="newReviewTitle()" (input)="newReviewTitle.set($any($event.target).value)" />
              <label for="rev-body">Review Description</label>
              <textarea id="rev-body" rows="3" placeholder="Share details about fabric, weave, and drape..." [value]="newReviewBody()" (input)="newReviewBody.set($any($event.target).value)"></textarea>

              <label for="rev-photos">Add Photos (up to 5 images)</label>
              <input id="rev-photos" type="file" multiple accept="image/*" (change)="onReviewPhotosSelected($event)" [disabled]="newReviewPhotos().length >= 5" />
              @if (newReviewPhotos().length > 0) {
                <div class="pdp-rev-upload-previews">
                  @for (up of newReviewPhotos(); track up; let idx = $index) {
                    <div class="pdp-rev-upload-thumb">
                      <img [src]="up" alt="Uploaded review preview" />
                      <button type="button" aria-label="Remove photo" (click)="removeReviewPhoto(idx)">×</button>
                    </div>
                  }
                </div>
              }

              <div class="pdp-rev-modal-actions">
                <button type="button" class="pdp-btn-cart" (click)="writeReviewOpen.set(false)">Cancel</button>
                <button type="button" class="pdp-btn-buy" (click)="submitReview()">Submit Review</button>
              </div>
            </div>
          </div>
        </div>
      }

      @if (sizeGuideOpen() || activeModal()) {
        <div class="pdp-modal-backdrop" (click)="closeModals()">
          <div class="pdp-info-modal" (click)="$event.stopPropagation()">
            <div class="pdp-modal-head">
              <h3>{{ modalTitle() }}</h3>
              <button type="button" class="pdp-modal-close" aria-label="Close" (click)="closeModals()">
                <lucide-icon [img]="X" [size]="18" />
              </button>
            </div>
            <p class="pdp-modal-body">{{ modalBody() }}</p>
          </div>
        </div>
      }
    </main>
  `,
  styles: [`
    :host {
      display: block;
    }

    .pdp-page {
      background: linear-gradient(145deg, #FFFCF8 0%, #FDF8F3 45%, #FAF1E8 100%);
      color: #241815;
      padding-bottom: 56px;
    }

    .pdp-container {
      width: 100%;
      max-width: 1920px;
      margin-inline: auto;
      padding-inline: clamp(16px, 3vw, 48px);
      box-sizing: border-box;
    }

    .pdp-breadcrumb {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 10px;
      min-height: 42px;
      font-size: 13.5px;
      color: #6B4F45;
    }

    .pdp-breadcrumb a {
      color: #6B4F45;
      text-decoration: none;
    }

    .pdp-breadcrumb .is-current {
      color: #581519;
      font-weight: 600;
    }

    /* Compact Luxury Mega Offers Banner */
    .pdp-mega-carousel {
      position: relative;
      isolation: isolate;
      display: grid;
      grid-template-columns: 22% 1fr;
      width: 88%;
      max-width: 1440px;
      height: 92px;
      margin: 8px auto 16px;
      border-radius: 12px;
      overflow: hidden;
      background: linear-gradient(115deg, #EAD1B8 0%, #F4E0CC 40%, #EDD3B9 75%, #E3C19F 100%);
      border: 1px solid rgba(184, 138, 80, 0.25);
      box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.95), 0 3px 8px rgba(88, 21, 25, 0.06);
    }

    .pdp-mega-carousel::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(
        115deg,
        transparent 35%,
        rgba(255, 245, 218, 0.08) 43%,
        rgba(255, 250, 235, 0.35) 50%,
        rgba(255, 245, 218, 0.08) 57%,
        transparent 65%
      );
      transform: translateX(-120%);
      animation: odop-banner-shine 8s ease-in-out infinite;
      pointer-events: none;
      z-index: 3;
    }

    @keyframes odop-banner-shine {
      0%, 70% { transform: translateX(-120%); }
      95%, 100% { transform: translateX(120%); }
    }

    .pdp-mega-brand {
      display: flex;
      flex-direction: column;
      justify-content: center;
      height: 92px;
      min-height: 0;
      padding: 0 22px;
      background: linear-gradient(90deg, #35090D 0%, #581519 42%, rgba(88, 21, 25, 0.32) 76%, transparent 100%);
      z-index: 2;
    }

    .pdp-mega-sub {
      font-size: 11.5px;
      font-weight: 500;
      color: #F7E8DC;
      opacity: 0.92;
      margin-top: 2px;
    }

    .pdp-mega-odop {
      font-size: 11.5px;
      font-weight: 600;
      letter-spacing: 0.14em;
      color: #FFF2D2;
    }

    .pdp-mega-title {
      font-family: var(--font-serif, Georgia, 'Playfair Display', serif);
      font-size: clamp(20px, 1.8vw, 28px);
      font-weight: 700;
      line-height: 1.05;
      color: #E5C18A;
      background-image: linear-gradient(110deg, #B88A50 0%, #D4AA72 25%, #FFF8DF 45%, #FFE1A5 50%, #D4AA72 65%, #B88A50 100%);
      background-size: 250% 100%;
      -webkit-background-clip: text;
      background-clip: text;
      -webkit-text-fill-color: transparent;
      filter: drop-shadow(0 1px 2px rgba(255, 213, 128, 0.2));
      animation: odop-gold-gleam 4s ease-in-out infinite;
    }

    @keyframes odop-gold-gleam {
      0%, 15% { background-position: 150% center; }
      65%, 100% { background-position: -100% center; }
    }

    .pdp-mega-slide {
      position: relative;
      display: grid;
      grid-template-columns: 54% 46%;
      align-items: center;
      height: 92px;
      min-height: 0;
      overflow: hidden;
      animation: megaSlideIn 650ms cubic-bezier(0.22, 1, 0.36, 1);
    }

    @keyframes megaSlideIn {
      from { opacity: 0.4; transform: translateX(18px); }
      to { opacity: 1; transform: translateX(0); }
    }

    .pdp-mega-copy {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 0 20px;
      z-index: 2;
    }

    .pdp-mega-collection {
      margin: 0;
      font-family: var(--font-serif, Georgia, 'Playfair Display', serif);
      font-size: clamp(18px, 1.4vw, 22px);
      font-weight: 600;
      color: #581519;
    }

    .pdp-mega-price-line {
      display: flex;
      flex-direction: column;
      line-height: 1.1;
    }

    .pdp-mega-starting { font-size: 12px; font-weight: 500; color: #6B4F45; }

    .pdp-mega-price {
      font-size: clamp(24px, 2vw, 30px);
      font-weight: 700;
      line-height: 1.1;
      color: #850E19;
      animation: odop-price-glow 3.5s ease-in-out infinite;
    }

    @keyframes odop-price-glow {
      0%, 100% { text-shadow: 0 0 0 transparent; }
      50% { text-shadow: 0 0 8px rgba(184, 138, 80, 0.22), 0 0 14px rgba(229, 193, 138, 0.12); }
    }

    @media (prefers-reduced-motion: reduce) {
      .pdp-mega-carousel::after,
      .pdp-mega-title,
      .pdp-mega-price,
      .pdp-mega-slide {
        animation: none;
      }
    }

    .pdp-mega-cta {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 16px;
      border-radius: 8px;
      background: #850E19;
      color: #FFF8EF;
      font-size: 13px;
      font-weight: 600;
      text-decoration: none;
      white-space: nowrap;
    }

    .pdp-mega-media {
      height: 92px;
      min-height: 0;
      overflow: hidden;
    }

    .pdp-mega-media img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      filter: contrast(1.06) saturate(1.12);
      -webkit-mask-image: linear-gradient(to right, transparent 0%, rgba(0, 0, 0, 0.45) 22%, #000 50%, #000 100%);
      mask-image: linear-gradient(to right, transparent 0%, rgba(0, 0, 0, 0.45) 22%, #000 50%, #000 100%);
    }

    .pdp-mega-controls {
      position: absolute;
      right: 14px;
      bottom: 8px;
      display: flex;
      align-items: center;
      gap: 8px;
      z-index: 3;
    }

    .pdp-mega-nav {
      width: 22px;
      height: 22px;
      border-radius: 50%;
      border: 0;
      background: rgba(255, 248, 239, 0.85);
      color: #581519;
      font-size: 15px;
      line-height: 1;
      cursor: pointer;
    }

    .pdp-mega-dots {
      display: flex;
      gap: 5px;
    }

    .pdp-mega-dot {
      width: 6px;
      height: 6px;
      padding: 0;
      border: 0;
      border-radius: 50%;
      background: rgba(184, 138, 80, 0.45);
      cursor: pointer;
    }

    .pdp-mega-dot.is-active {
      width: 16px;
      border-radius: 999px;
      background: #581519;
    }

    .pdp-purchase-grid {
      display: grid;
      grid-template-columns: minmax(0, 38fr) minmax(0, 34fr) minmax(0, 28fr);
      gap: clamp(24px, 1.7vw, 32px);
      align-items: start;
      width: 100%;
    }

    /* Gallery */
    .pdp-gallery {
      display: grid;
      grid-template-columns: 78px minmax(0, 1fr);
      gap: 14px;
      align-items: start;
    }

    .pdp-thumbs {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .pdp-thumb-btn {
      padding: 0;
      border-radius: 8px;
      border: 1px solid transparent;
      overflow: hidden;
      aspect-ratio: 4 / 5;
      cursor: pointer;
      background: #FFFAF5;
    }

    .pdp-thumb-btn.is-active {
      border: 2px solid #850E19;
    }

    .pdp-thumb-btn img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .pdp-main-media {
      position: relative;
      border-radius: 14px;
      overflow: hidden;
      aspect-ratio: 4 / 5;
      background: #FFFAF5;
      border: 1px solid #E4D3C3;
    }

    .pdp-main-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .pdp-media-actions {
      position: absolute;
      top: 12px;
      right: 12px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .pdp-media-btn {
      width: 40px;
      height: 40px;
      border: 0;
      border-radius: 50%;
      background: #FFF9F2;
      color: #581519;
      display: grid;
      place-items: center;
      cursor: pointer;
      box-shadow: 0 3px 8px rgba(53, 9, 13, 0.16);
    }

    .pdp-media-btn.is-wishlisted svg {
      fill: #581519;
    }

    .pdp-dots {
      display: flex;
      justify-content: center;
      gap: 6px;
      margin-top: 12px;
    }

    .pdp-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: #D8C4B2;
    }

    .pdp-dot.is-active {
      background: #850E19;
      width: 18px;
      border-radius: 999px;
    }

    /* Middle Info Column */
    .pdp-info-col {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .pdp-top-meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .pdp-bestseller {
      padding: 4px 10px;
      border-radius: 6px;
      background: #FCE7CD;
      color: #792622;
      font-size: 12px;
      font-weight: 600;
    }

    .pdp-share-btn {
      border: 1px solid #E4D3C3;
      background: #FFFAF5;
      color: #581519;
      border-radius: 999px;
      padding: 5px 12px;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 12.5px;
      font-weight: 600;
      cursor: pointer;
    }

    .pdp-seller-link {
      display: inline-block;
      margin-bottom: 10px;
      font-size: 15px;
      font-weight: 600;
      color: #6B4F45;
      text-decoration: none;
    }

    .purchase-assistance {
      padding-inline-start: 28px;
      border-inline-start: 1px solid #DDCDBD;
      display: flex;
      flex-direction: column;
      gap: 18px;
    }

    .pdp-assist-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      margin-bottom: 10px;
    }

    .pdp-assist-title {
      display: flex;
      align-items: center;
      gap: 10px;
      color: #581519;
    }

    .pdp-assist-title--mb { margin-bottom: 12px; }
    .pdp-assist-title h2 { margin: 0; font-family: var(--font-serif, Georgia, 'Playfair Display', serif); font-size: 22px; font-weight: 600; color: #581519; }
    .pdp-assist-icon { color: #850E19; }
    .pdp-assist-sub { margin: 0; font-size: 13.5px; color: #59443C; }
    .pdp-assist-hr { border: 0; border-top: 1px solid #DDCDBD; margin: 0; }

    .pdp-link-arrow {
      border: 0;
      background: transparent;
      color: #850E19;
      font-size: 13.5px;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      cursor: pointer;
    }

    .bank-offer-row {
      display: grid;
      grid-template-columns: clamp(96px, 6.5vw, 118px) minmax(0, 1fr) 40px;
      align-items: center;
      gap: 14px;
      padding-block: 10px;
    }

    .pdp-mini-card {
      aspect-ratio: 1.586;
      border-radius: 8px;
      padding: 7px 8px;
      color: #FFFFFF;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      position: relative;
      filter: drop-shadow(0 3px 4px rgba(36, 24, 21, 0.12));
    }

    .pdp-mini-card--navy { background: linear-gradient(135deg, #172B53 0%, #27447A 100%); }
    .pdp-mini-card--rust { background: linear-gradient(135deg, #A33F16 0%, #D96B27 100%); }
    .pdp-mini-bank { font-size: 8.5px; font-weight: 700; letter-spacing: 0.04em; }
    .pdp-mini-chip { width: 16px; height: 11px; border-radius: 3px; background: #E5C18A; }
    .pdp-mini-brand { position: absolute; right: 8px; bottom: 6px; font-size: 9.5px; font-weight: 700; }

    .pdp-offer-copy {
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-width: 0;
    }

    .pdp-offer-copy strong { font-size: 15.5px; font-weight: 700; color: #581519; }
    .pdp-offer-copy span { font-size: 13px; color: #59443C; }

    .pdp-offer-link {
      border: 0;
      background: transparent;
      padding: 0;
      text-align: left;
      font-size: 13px;
      font-weight: 600;
      color: #850E19;
      cursor: pointer;
    }

    .pdp-plus-btn {
      width: 40px;
      height: 40px;
      border: 0;
      background: transparent;
      color: #850E19;
      display: grid;
      place-items: center;
      cursor: pointer;
    }

    .pdp-deliv-rows {
      display: flex;
      flex-direction: column;
      gap: 10px;
      margin-top: 6px;
    }

    .pdp-deliv-rows p {
      margin: 0;
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 13.5px;
      color: #59443C;
    }
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 12px;
    }

    .pdp-offers-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 12px;
    }

    .pdp-offers-top .pdp-offers-head {
      margin-bottom: 0;
      align-items: center;
    }

    .pdp-bank-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      margin-bottom: 12px;
    }

    .pdp-bank-card {
      background: #FFF6EB;
      border: 1px solid #E5CDB5;
      border-radius: 12px;
      padding: 10px;
      display: flex;
      flex-direction: column;
      gap: 5px;
    }

    .pdp-bank-name { font-size: 12.5px; font-weight: 600; color: #241816; }

    .pdp-mini-card {
      height: 54px;
      border-radius: 8px;
      padding: 8px;
      color: #FFFFFF;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      position: relative;
      font-size: 10px;
    }

    .pdp-mini-card--navy { background: linear-gradient(135deg, #172B53 0%, #27447A 100%); }
    .pdp-mini-card--rust { background: linear-gradient(135deg, #7B2D18 0%, #B24B2B 100%); }

    .pdp-mini-chip {
      width: 16px;
      height: 11px;
      border-radius: 3px;
      background: #D4AA72;
    }

    .pdp-mini-num { font-size: 9.5px; letter-spacing: 0.06em; opacity: 0.9; }
    .pdp-mini-brand { position: absolute; right: 8px; bottom: 6px; font-weight: 700; font-size: 10px; }

    .pdp-bank-off { font-size: 15px; font-weight: 700; color: #581519; }
    .pdp-bank-sub { font-size: 11.5px; color: #6B4F45; }

    .pdp-bank-more {
      border: 0;
      background: transparent;
      padding: 2px 0 0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      color: #850E19;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
    }

    .pdp-acc-btn {
      width: 100%;
      padding: 10px 2px;
      border: 0;
      border-top: 1px solid #E4D3C3;
      background: transparent;
      display: flex;
      align-items: center;
      gap: 10px;
      text-align: left;
      color: #581519;
      cursor: pointer;
    }

    .pdp-pol-title { flex: 1; font-size: 13.5px; font-weight: 600; color: #241816; }

    .pdp-emi-body {
      padding: 10px 12px;
      border-radius: 10px;
      background: #F7E8DC;
      margin-bottom: 4px;
    }

    .pdp-emi-note { display: block; font-size: 11.5px; color: #6B4F45; }
    .pdp-emi-amt { display: block; font-size: 20px; font-weight: 700; color: #581519; margin: 2px 0; }
    .pdp-emi-amt span { font-size: 12px; font-weight: 500; color: #6B4F45; }
    .pdp-emi-body p { margin: 0 0 4px; font-size: 11.5px; color: #6B4F45; }

    .pdp-pol-body {
      padding: 0 4px 10px 30px;
      font-size: 12.5px;
      line-height: 1.5;
      color: #6B4F45;
    }

    .pdp-pol-body p { margin: 0; }

    .pdp-title-row .pdp-title {
      margin: 0;
      font-family: var(--font-serif, Georgia, 'Playfair Display', serif);
      font-size: clamp(30px, 2.4vw, 38px);
      font-weight: 700;
      line-height: 1.22;
      color: #581519;
    }

    .pdp-attrs-wrap {
      margin: 0 0 6px;
    }
    .pdp-attrs {
      margin: 0;
      font-size: 14.5px;
      line-height: 1.5;
      color: #6B4F45;
      display: -webkit-box;
      -webkit-line-clamp: 1;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    .pdp-attrs.is-expanded {
      display: block;
      -webkit-line-clamp: unset;
      overflow: visible;
    }
    .pdp-more-btn {
      margin-top: 2px;
      padding: 0;
      border: 0;
      background: transparent;
      color: #850E19;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
    }
    .pdp-more-btn:hover { text-decoration: underline; }

    .pdp-rating-row {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 14px;
      color: #211714;
      text-decoration: none;
    }

    .pdp-star { color: #E99A19; fill: #E99A19; }
    .pdp-sep { color: #CBB7A6; }

    .pdp-price-row {
      display: flex;
      align-items: baseline;
      gap: 12px;
      flex-wrap: wrap;
    }

    .pdp-price {
      font-size: 36px;
      font-weight: 700;
      color: #850E19;
      line-height: 1.1;
    }

    .pdp-mrp {
      font-size: 18px;
      color: #857268;
      text-decoration: line-through;
    }

    .pdp-discount {
      padding: 4px 10px;
      border-radius: 6px;
      background: #DDEBCB;
      color: #28552F;
      font-size: 13px;
      font-weight: 600;
    }

    .pdp-tax-note {
      margin: 4px 0 0;
      font-size: 13px;
      color: #6B4F45;
    }

    .pdp-label {
      margin: 0 0 8px;
      font-size: 14px;
      color: #211714;
    }

    .pdp-swatches {
      display: flex;
      gap: 10px;
    }

    .pdp-swatch {
      position: relative;
      width: 56px;
      height: 56px;
      padding: 0;
      border-radius: 8px;
      border: 1px solid #E4D3C3;
      overflow: hidden;
      cursor: pointer;
    }

    .pdp-swatch.is-active {
      border: 2px solid #850E19;
    }

    .pdp-swatch img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .pdp-swatch-check {
      position: absolute;
      right: 4px;
      bottom: 4px;
      width: 18px;
      height: 18px;
      border-radius: 50%;
      background: #850E19;
      color: #FFFFFF;
      display: grid;
      place-items: center;
    }

    .pdp-size-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .pdp-link-btn {
      border: 0;
      background: transparent;
      color: #850E19;
      font-size: 13.5px;
      font-weight: 600;
      text-decoration: underline;
      cursor: pointer;
    }

    .pdp-measure-box {
      min-height: 44px;
      padding: 0 14px;
      border-radius: 8px;
      border: 1px solid #DCCABB;
      background: #FFFAF5;
      display: flex;
      align-items: center;
      font-size: 14px;
      color: #211714;
    }

    .pdp-qty-row {
      display: flex;
      align-items: center;
      gap: 14px;
    }

    .pdp-qty-row .pdp-label { margin: 0; }

    .pdp-qty-ctrl {
      display: inline-flex;
      align-items: center;
      justify-content: space-between;
      width: 126px;
      height: 42px;
      border-radius: 8px;
      border: 1px solid #DCCABB;
      background: #FFFAF5;
    }

    .pdp-qty-ctrl button {
      width: 38px;
      height: 40px;
      border: 0;
      background: transparent;
      color: #581519;
      display: grid;
      place-items: center;
      cursor: pointer;
    }

    .pdp-qty-ctrl button:disabled { opacity: 0.4; cursor: not-allowed; }
    .pdp-qty-ctrl span { font-weight: 600; }

    .pdp-wow-deal {
      margin: 12px 0 16px;
      padding: 12px 14px;
      border-radius: 12px;
      background: linear-gradient(135deg, #FFF7DA 0%, #FFEFC2 100%);
      border: 1px solid #E8CE82;
    }
    .pdp-wow-head {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 6px;
    }
    .pdp-wow-badge {
      padding: 2px 8px;
      border-radius: 999px;
      background: #850E19;
      color: #FFFFFF;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.5px;
    }
    .pdp-wow-title {
      font-size: 13px;
      font-weight: 700;
      color: #581519;
    }
    .pdp-wow-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .pdp-wow-seller {
      display: block;
      font-size: 14px;
      color: #241815;
    }
    .pdp-wow-meta {
      font-size: 12px;
      color: #59443C;
    }
    .pdp-wow-price-col {
      text-align: right;
    }
    .pdp-wow-price {
      display: block;
      font-size: 18px;
      font-weight: 700;
      color: #581519;
    }
    .pdp-wow-tag {
      font-size: 11px;
      font-weight: 700;
      color: #1E4620;
    }

    .pdp-cta-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 14px;
      margin-top: 4px;
    }

    .pdp-btn-cart,
    .pdp-btn-buy {
      height: 52px;
      border-radius: 10px;
      font-size: 16px;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      cursor: pointer;
    }

    .pdp-btn-cart {
      background: #FFFAF5;
      border: 1.5px solid #850E19;
      color: #850E19;
    }

    .pdp-btn-buy {
      background: linear-gradient(180deg, #9D2530 0%, #850E19 50%, #650810 100%);
      border: 1px solid #850E19;
      color: #FFFFFF;
      box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.22), 0 3px 8px rgba(88, 21, 25, 0.12);
    }

    /* Right Column */
    .pdp-right-col {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .pdp-card {
      background: linear-gradient(145deg, #FFFCF8 0%, #FAF0E6 100%);
      border: 1px solid #E4D3C3;
      border-radius: 14px;
      padding: 16px;
      box-shadow:
        inset 0 1px 1px rgba(255, 255, 255, 0.95),
        inset 0 -1px 1px rgba(133, 85, 52, 0.04),
        0 4px 12px rgba(88, 21, 25, 0.035);
    }

    .pdp-offers-head {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      margin-bottom: 10px;
    }

    .pdp-offers-icon { color: #850E19; margin-top: 3px; }
    .pdp-offers-head h2 { margin: 0; font-size: 20px; font-weight: 700; color: #581519; }
    .pdp-offers-head p { margin: 2px 0 0; font-size: 13px; color: #6B4F45; }

    .pdp-card-title {
      margin: 0 0 12px;
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 18px;
      font-weight: 700;
      color: #581519;
    }

    .pdp-pin-box {
      display: flex;
      align-items: center;
      height: 44px;
      border-radius: 8px;
      border: 1px solid #DCCABB;
      background: #FFFCF8;
      padding-left: 10px;
      overflow: hidden;
      margin-bottom: 10px;
    }

    .pdp-pin-icon { color: #850E19; flex-shrink: 0; }

    .pdp-pin-box input {
      flex: 1;
      min-width: 0;
      border: 0;
      background: transparent;
      padding: 0 10px;
      font-size: 14px;
      outline: none;
    }

    .pdp-pin-box button {
      height: 100%;
      padding: 0 16px;
      border: 0;
      background: linear-gradient(180deg, #9D2530 0%, #850E19 100%);
      color: #FFFFFF;
      font-size: 13.5px;
      font-weight: 600;
      cursor: pointer;
    }

    .pdp-pin-result {
      margin: 0 0 10px;
      font-size: 12.5px;
      font-weight: 600;
      color: #28552F;
    }

    .pdp-pin-result.is-error { color: #850E19; }

    .pdp-row-btn {
      width: 100%;
      min-height: 58px;
      padding: 10px 4px;
      border: 0;
      border-top: 1px solid #E4D3C3;
      background: transparent;
      display: flex;
      align-items: center;
      gap: 12px;
      text-align: left;
      color: #581519;
      cursor: pointer;
    }

    .pdp-row-text {
      flex: 1;
      display: flex;
      flex-direction: column;
    }

    .pdp-row-text strong { font-size: 14.5px; color: #211714; }
    .pdp-row-text span { font-size: 12.5px; color: #6B4F45; }

    /* Tabs & Overview */
    .pdp-tabs-section {
      margin-top: 32px;
    }

    .pdp-tabs-bar {
      display: flex;
      gap: 28px;
      border-bottom: 1px solid #DDCDBD;
      overflow-x: auto;
    }

    .pdp-tabs-bar button {
      border: 0;
      border-bottom: 3px solid transparent;
      background: transparent;
      min-height: 48px;
      padding: 12px 4px;
      font-size: 15px;
      font-weight: 500;
      line-height: 1.4;
      color: #49332C;
      opacity: 1;
      white-space: nowrap;
      cursor: pointer;
      transition: color 180ms ease, border-color 180ms ease;
    }

    .pdp-tabs-bar button:hover {
      color: #581519;
    }

    .pdp-tabs-bar button.is-active {
      color: #850E19;
      font-weight: 600;
      border-bottom-color: #850E19;
    }

    .pdp-tabs-bar button:focus-visible {
      outline: 2px solid #850E19;
      outline-offset: 3px;
    }

    .pdp-overview-grid {
      display: grid;
      grid-template-columns: 1.1fr 1fr 1.1fr;
      gap: 28px;
      padding: 24px 0;
    }

    .pdp-tab-panel {
      padding: 22px 0;
    }

    .pdp-spec-grid {
      list-style: none;
      margin: 0;
      padding: 0;
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 12px 32px;
    }

    .pdp-spec-grid li {
      display: flex;
      justify-content: space-between;
      font-size: 14px;
      border-bottom: 1px dashed #E4D3C3;
      padding-bottom: 8px;
    }

    .pdp-spec-grid li span { color: #6B4F45; }
    .pdp-spec-grid li strong { color: #211714; }

    .pdp-rev-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 20px;
    }

    .pdp-rev-header h3 {
      margin: 0;
      font-family: var(--font-serif, Georgia, 'Playfair Display', serif);
      font-size: 26px;
      font-weight: 700;
      color: #581519;
    }

    .pdp-write-rev-btn {
      height: 44px;
      padding: 0 18px;
      border-radius: 8px;
      border: 1.5px solid #850E19;
      background: transparent;
      color: #850E19;
      font-size: 14.5px;
      font-weight: 600;
      cursor: pointer;
    }

    .pdp-rev-summary-grid {
      display: grid;
      grid-template-columns: 160px minmax(0, 420px);
      gap: 24px;
      align-items: center;
      margin-bottom: 24px;
    }

    .pdp-rev-score {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .pdp-rev-score strong { font-size: 40px; font-weight: 700; color: #581519; line-height: 1.1; }
    .pdp-rev-score span { font-size: 13.5px; color: #49332C; }

    .pdp-rev-bars { display: flex; flex-direction: column; gap: 8px; }
    .pdp-rev-bar-row { display: grid; grid-template-columns: 36px 1fr 38px; align-items: center; gap: 10px; font-size: 13px; color: #49332C; }
    .pdp-rev-track { height: 8px; border-radius: 999px; background: #EADDD2; overflow: hidden; }
    .pdp-rev-fill { height: 100%; border-radius: 999px; background: #B88A50; }

    .pdp-review-top { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; }
    .pdp-rev-pill { padding: 2px 8px; border-radius: 6px; background: #32613B; color: #FFFFFF; font-size: 12px; font-weight: 700; }

    .review-metadata {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 8px 12px;
      font-size: 14px;
      color: #6B4F45;
      margin-top: 12px;
    }

    .verified-purchase {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      color: #32613B;
      font-size: 13px;
      font-weight: 500;
      margin-inline-start: 0;
    }

    .pdp-view-all-rev {
      margin-top: 16px;
      min-height: 44px;
      border: 0;
      background: transparent;
      color: #850E19;
      font-size: 15px;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
    }

    .pdp-cust-photos-sec { margin: 20px 0; padding-top: 16px; border-top: 1px solid #DDCDBD; }
    .pdp-cust-photos-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; }
    .pdp-cust-photos-head h4 { margin: 0; font-size: 16px; font-weight: 600; color: #581519; }
    .pdp-cust-photos-grid { display: flex; gap: 12px; overflow-x: auto; }
    .pdp-cust-photo { width: 104px; height: 104px; border-radius: 8px; object-fit: cover; cursor: pointer; flex-shrink: 0; }
    .pdp-rev-item-photos { display: flex; gap: 10px; margin-top: 12px; }
    .pdp-rev-item-photos img { width: 76px; height: 76px; border-radius: 8px; object-fit: cover; }
    .pdp-rev-actions-row { display: flex; justify-content: space-between; margin-top: 12px; }
    .pdp-rev-act-btn { border: 0; background: transparent; padding: 0; font-size: 13px; color: #6B4F45; cursor: pointer; }
    .pdp-rev-upload-previews { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 4px; }
    .pdp-rev-upload-thumb { position: relative; width: 64px; height: 64px; border-radius: 8px; overflow: hidden; }
    .pdp-rev-upload-thumb img { width: 100%; height: 100%; object-fit: cover; }
    .pdp-rev-upload-thumb button { position: absolute; top: 2px; right: 2px; width: 20px; height: 20px; border-radius: 50%; border: 0; background: rgba(33, 23, 20, 0.75); color: #fff; font-size: 13px; line-height: 1; cursor: pointer; }

    .pdp-review-modal { width: min(600px, calc(100vw - 32px)); background: #FFFCF8; padding: 24px; }
    .pdp-rev-modal-prod { display: flex; align-items: center; gap: 12px; margin-bottom: 16px; }
    .pdp-rev-modal-prod img { width: 52px; height: 64px; border-radius: 8px; object-fit: cover; }
    .pdp-rev-modal-prod div { display: flex; flex-direction: column; }
    .pdp-rev-modal-prod strong { color: #581519; }
    .pdp-rev-modal-prod span { font-size: 13px; color: #6B4F45; }
    .pdp-rev-form { display: flex; flex-direction: column; gap: 10px; }
    .pdp-rev-form label { font-size: 13.5px; font-weight: 600; color: #241815; }
    .pdp-rev-form input, .pdp-rev-form textarea { padding: 10px 12px; border-radius: 8px; border: 1px solid #DDCDBD; background: #FFFFFF; font-size: 14px; }
    .pdp-rev-stars { display: flex; gap: 6px; }
    .pdp-rev-stars button { border: 0; background: transparent; font-size: 24px; color: #DDCDBD; cursor: pointer; padding: 0; }
    .pdp-rev-stars button.is-on { color: #C88A27; }
    .pdp-rev-modal-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 8px; }

    .pdp-review-summary {
      display: flex;
      align-items: baseline;
      gap: 12px;
      margin-bottom: 16px;
    }

    .pdp-review-summary strong { font-size: 28px; color: #581519; }
    .pdp-review-summary span { font-size: 14px; color: #6B4F45; }

    .pdp-review-list,
    .pdp-qa-list {
      display: grid;
      gap: 14px;
    }

    .pdp-review-item,
    .pdp-qa-item,
    .pdp-seller-panel {
      padding: 14px 16px;
      border-radius: 12px;
      background: #FFFAF5;
      border: 1px solid #E4D3C3;
    }

    .pdp-review-head {
      display: flex;
      justify-content: space-between;
      font-size: 14px;
      color: #581519;
      margin-bottom: 6px;
    }

    .pdp-review-head span { font-size: 12px; color: #28552F; font-weight: 600; }
    .pdp-review-item p,
    .pdp-qa-item p,
    .pdp-seller-panel p { margin: 4px 0 0; font-size: 14px; color: #6B4F45; line-height: 1.5; }
    .pdp-seller-panel h3 { margin: 0 0 4px; color: #581519; }

    .pdp-overview-col h3,
    .pdp-craft-card h3 {
      margin: 0 0 10px;
      font-size: 18px;
      font-weight: 700;
      color: #581519;
    }

    .pdp-overview-col p,
    .pdp-craft-card p {
      margin: 0;
      font-size: 14.5px;
      line-height: 1.6;
      color: #6B4F45;
    }

    .pdp-highlights {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .pdp-highlights li {
      display: flex;
      justify-content: space-between;
      font-size: 14px;
      border-bottom: 1px dashed #E4D3C3;
      padding-bottom: 6px;
    }

    .pdp-craft-card {
      display: flex;
      gap: 14px;
      align-items: center;
      padding: 14px;
      border-radius: 14px;
      background: #FFFAF5;
      border: 1px solid #E4D3C3;
    }

    .pdp-craft-card img {
      width: 110px;
      height: 92px;
      border-radius: 10px;
      object-fit: cover;
      flex-shrink: 0;
    }

    /* Similar Products */
    .pdp-similar-section {
      margin-top: 24px;
    }

    .pdp-section-heading {
      margin: 0 0 18px;
      font-family: var(--font-serif, Georgia, 'Playfair Display', serif);
      font-size: 24px;
      font-weight: 700;
      color: #581519;
    }

    .pdp-similar-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 24px;
    }

    /* Modals */
    .pdp-modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(33, 23, 20, 0.65);
      display: grid;
      place-items: center;
      z-index: 1000;
      padding: 20px;
    }

    .pdp-lightbox img {
      max-width: min(90vw, 720px);
      max-height: 85vh;
      border-radius: 14px;
    }

    .pdp-info-modal {
      width: min(460px, 100%);
      background: #FFFAF5;
      border-radius: 16px;
      padding: 20px 24px;
      border: 1px solid #E4D3C3;
    }

    .pdp-modal-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 10px;
    }

    .pdp-modal-head h3 { margin: 0; color: #581519; }

    .pdp-modal-close {
      width: 34px;
      height: 34px;
      border-radius: 50%;
      border: 0;
      background: #F7E8DC;
      color: #581519;
      display: grid;
      place-items: center;
      cursor: pointer;
    }

    .pdp-modal-body { margin: 0; font-size: 14.5px; line-height: 1.6; color: #211714; }

    @media (max-width: 1180px) {
      .pdp-purchase-grid {
        grid-template-columns: 1fr 1fr;
      }
      .pdp-right-col {
        grid-column: 1 / -1;
        display: grid;
        grid-template-columns: 1fr 1fr;
      }
      .pdp-overview-grid,
      .pdp-similar-grid {
        grid-template-columns: 1fr 1fr;
      }
    }

    @media (max-width: 767px) {
      .pdp-promo-strip,
      .pdp-purchase-grid,
      .pdp-right-col,
      .pdp-overview-grid,
      .pdp-similar-grid,
      .pdp-gallery {
        grid-template-columns: 1fr;
      }
      .pdp-promo-strip { flex-direction: column; align-items: flex-start; }
      .pdp-thumbs { flex-direction: row; overflow-x: auto; }
      .pdp-thumb-btn { width: 64px; flex-shrink: 0; }
    }
  `],
})
export class ProductDetailPageComponent {
  private readonly route = inject(ActivatedRoute)
  private readonly router = inject(Router)
  private readonly checkout = inject(CheckoutService)
  private readonly cart = inject(CartService)
  private readonly authModal = inject(BuyerAuthModalService)
  private readonly recentlyViewed = inject(RecentlyViewedService)

  readonly ArrowRight = ArrowRight
  readonly Check = Check
  readonly ChevronRight = ChevronRight
  readonly CreditCard = CreditCard
  readonly Expand = Expand
  readonly Headphones = Headphones
  readonly Heart = Heart
  readonly Landmark = Landmark
  readonly MapPin = MapPin
  readonly Minus = Minus
  readonly Plus = Plus
  readonly RotateCcw = RotateCcw
  readonly Share2 = Share2
  readonly ShieldCheck = ShieldCheck
  readonly ShoppingCart = ShoppingCart
  readonly Star = Star
  readonly Tag = Tag
  readonly Truck = Truck
  readonly X = X
  readonly Zap = Zap

  readonly colourVariants = COLOUR_VARIANTS
  readonly tabs = ['Description', 'Product Highlights', 'Specifications', 'Ratings & Reviews', 'Questions & Answers', 'Seller Info', 'Policies']

  readonly megaSlides = [
    { collection: 'Sambalpuri Sarees', price: '₹1,499', image: '/images/ikat.webp', alt: 'Sambalpuri Pasapalli Ikat Saree', theme: 'theme-burgundy', route: '/women/sarees' },
    { collection: 'Bomkai Collection', price: '₹2,499', image: '/images/artisan-stage-weaving.jpg', alt: 'Bomkai Handloom Saree', theme: 'theme-emerald', route: '/women/sarees' },
    { collection: 'Berhampuri Patta', price: '₹3,999', image: '/images/pattachitra.webp', alt: 'Berhampuri Patta Silk Saree', theme: 'theme-royal', route: '/women/sarees' },
    { collection: 'Khandua Silk Sarees', price: '₹2,999', image: '/images/artisan-stage-creation.jpg', alt: 'Khandua Silk Saree', theme: 'theme-amber', route: '/women/sarees' },
    { collection: 'Kotpad Handloom', price: '₹1,999', image: '/images/artisan-stage-thread.jpg', alt: 'Kotpad Handloom Saree', theme: 'theme-terracotta', route: '/women/sarees' },
    { collection: 'Pasapalli Collection', price: '₹2,799', image: '/images/ikat.webp', alt: 'Pasapalli Checkerboard Saree', theme: 'theme-wine', route: '/women/sarees' },
    { collection: 'Festive Silk Collection', price: '₹3,499', image: '/images/pattachitra.webp', alt: 'Festive Silk Saree', theme: 'theme-plum', route: '/women/sarees' },
  ]
  readonly megaIdx = signal(0)
  readonly megaPaused = signal(false)
  readonly activeMegaSlide = computed(() => this.megaSlides[this.megaIdx()])

  readonly product = signal<PdpViewModel | null>(null)
  readonly activeImgIdx = signal(0)
  readonly wishlisted = signal(false)
  readonly shareCopied = signal(false)
  readonly selectedColour = signal(COLOUR_VARIANTS[0])
  readonly qty = signal(1)
  readonly descExpanded = signal(false)
  readonly added = signal(false)
  readonly pinInput = signal('')
  readonly pinStatus = signal('')
  readonly pinError = signal(false)
  readonly activeTab = signal('Description')
  readonly lightboxOpen = signal(false)
  readonly sizeGuideOpen = signal(false)
  readonly writeReviewOpen = signal(false)
  readonly showAllReviews = signal(false)
  readonly newReviewRating = signal(5)
  readonly newReviewTitle = signal('')
  readonly newReviewBody = signal('')
  readonly newReviewPhotos = signal<string[]>([])
  readonly customerPhotos = [
    '/images/ikat.webp',
    '/images/artisan-stage-weaving.jpg',
    '/images/pattachitra.webp',
    '/images/artisan-stage-creation.jpg',
    '/images/artisan-stage-thread.jpg',
  ]
  readonly emiOpen = signal(false)
  readonly openPolicy = signal<string | null>(null)
  readonly activeModal = signal<'bank' | 'emi' | 'return' | 'cod' | 'support' | null>(null)

  readonly ratingBars = [
    { star: 5, pct: 92 },
    { star: 4, pct: 6 },
    { star: 3, pct: 1 },
    { star: 2, pct: 1 },
    { star: 1, pct: 0 },
  ]

  readonly allReviews = [
    { rating: '5.0', title: 'Beautiful fabric and craftsmanship', body: 'The saree looks beautiful in natural light. The fabric quality and intricate weaving details are impressive.', author: 'Ananya Mohanty', verified: true, date: '12 Dec 2024', helpful: 12, photos: ['/images/ikat.webp', '/images/artisan-stage-weaving.jpg'] },
    { rating: '5.0', title: 'True Odisha handloom', body: 'Lightweight, comfortable, and looks even better in natural daylight. Worth every rupee.', author: 'Subhashree Das', verified: true, date: '04 Dec 2024', helpful: 8, photos: ['/images/pattachitra.webp'] },
    { rating: '4.8', title: 'Authentic Sambalpuri border', body: 'Neatly packed with the matching blouse piece. Delivered on time.', author: 'Priyanka Patnaik', verified: true, date: '22 Nov 2024', helpful: 5, photos: [] },
  ]

  readonly visibleReviews = computed(() =>
    this.showAllReviews() ? this.allReviews : this.allReviews.slice(0, 2)
  )

  onReviewPhotosSelected(event: Event): void {
    const input = event.target as HTMLInputElement
    const files = Array.from(input.files ?? []).slice(0, 5 - this.newReviewPhotos().length)
    for (const file of files) {
      const url = URL.createObjectURL(file)
      this.newReviewPhotos.update(list => [...list, url])
    }
    input.value = ''
  }

  removeReviewPhoto(index: number): void {
    this.newReviewPhotos.update(list => list.filter((_, i) => i !== index))
  }

  submitReview(): void {
    this.writeReviewOpen.set(false)
    this.newReviewTitle.set('')
    this.newReviewBody.set('')
    this.newReviewPhotos.set([])
  }

  readonly policyAccordions = [
    { key: 'return', title: 'Return & Refund Policy', icon: this.RotateCcw, summary: 'Easy 7-day return for unused products with original tags and handloom weave intact. Refunds are processed within 5–7 business days.' },
    { key: 'cod', title: 'Cash on Delivery', icon: this.ShieldCheck, summary: 'Available on eligible PIN codes for orders up to ₹25,000. Pay via cash or UPI at delivery.' },
    { key: 'payment', title: 'Accepted Payment Methods', icon: this.CreditCard, summary: 'UPI, Visa, Mastercard, RuPay, Credit & Debit Cards, Net Banking, and eligible EMI plans.' },
    { key: 'terms', title: 'Terms & Conditions', icon: this.Tag, summary: 'Prices include applicable taxes. Slight natural variations are a hallmark of authentic handloom weaving.' },
    { key: 'support', title: 'Customer Support', icon: this.Headphones, summary: 'ODOP Buyer Support is available Monday–Saturday, 9:30 AM – 6:30 PM IST via your Orders dashboard.' },
  ]

  togglePolicy(key: string): void {
    this.openPolicy.update(curr => curr === key ? null : key)
  }

  readonly discountPct = computed(() => {
    const p = this.product()
    if (!p?.originalPrice || p.originalPrice <= p.price) return 0
    return Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100)
  })

  readonly similarProducts = computed<PlpProduct[]>(() => PLP_CATALOG.slice(0, 4))

  constructor() {
    this.route.paramMap.pipe(takeUntilDestroyed()).subscribe(params => {
      const slug = params.get('slug') ?? ''
      const plpMatch = PLP_CATALOG.find(p => p.slug === slug)
      const homeCatalog = [...BEST_SELLER_PRODUCTS, ...NEW_ARRIVAL_PRODUCTS, ...MENS_WEAR_PRODUCTS]
      const homeMatch = homeCatalog.find(p => p.id === slug)

      if (plpMatch) {
        this.product.set({
          id: plpMatch.id,
          slug: plpMatch.slug,
          title: plpMatch.title,
          sellerName: plpMatch.sellerName,
          district: plpMatch.district,
          category: plpMatch.category,
          price: plpMatch.price,
          originalPrice: plpMatch.originalPrice,
          rating: plpMatch.rating,
          reviewCount: plpMatch.reviewCount,
          inStock: plpMatch.inStock,
          giVerified: !!plpMatch.giVerified,
          isBestseller: !!plpMatch.isBestseller,
          material: plpMatch.material || 'Pure Silk',
          description: plpMatch.description || `Authentic handwoven ${plpMatch.title} crafted by master artisans of ${plpMatch.district}, Odisha.`,
          images: [
            plpMatch.image,
            '/images/ikat.webp',
            '/images/artisan-stage-weaving.jpg',
            '/images/pattachitra.webp',
            '/images/artisan-stage-creation.jpg',
            '/images/artisan-stage-thread.jpg',
          ],
        })
        this.recentlyViewed.record(plpMatch.id)
      } else {
        const fallback = homeMatch ?? homeCatalog[0]
        this.product.set({
          id: fallback.id,
          slug: fallback.id,
          title: fallback.title,
          sellerName: fallback.sellerName,
          district: fallback.district,
          category: fallback.category,
          price: fallback.price,
          originalPrice: fallback.originalPrice,
          rating: fallback.rating,
          reviewCount: fallback.reviewCount,
          inStock: fallback.inStock,
          giVerified: true,
          isBestseller: true,
          material: 'Pure Silk',
          description: fallback.description,
          images: [
            fallback.image.src,
            '/images/ikat.webp',
            '/images/artisan-stage-weaving.jpg',
            '/images/pattachitra.webp',
            '/images/artisan-stage-creation.jpg',
            '/images/artisan-stage-thread.jpg',
          ],
        })
        this.recentlyViewed.record(fallback.id)
      }
      this.activeImgIdx.set(0)
      this.qty.set(1)
    })

    const timer = window.setInterval(() => {
      if (!this.megaPaused()) {
        this.nextMegaSlide()
      }
    }, 5500)
    this.route.paramMap.pipe(takeUntilDestroyed()).subscribe({ complete: () => window.clearInterval(timer) })
  }

  nextMegaSlide(): void {
    this.megaIdx.update(i => (i + 1) % this.megaSlides.length)
  }

  prevMegaSlide(): void {
    this.megaIdx.update(i => (i - 1 + this.megaSlides.length) % this.megaSlides.length)
  }

  shareProduct(title: string): void {
    navigator.clipboard?.writeText(window.location.href).catch(() => {})
    this.shareCopied.set(true)
    window.setTimeout(() => this.shareCopied.set(false), 1800)
  }

  handleAddToCart(): void {
    const p = this.product()
    if (p) {
      this.cart.addToCart({
        id: p.id,
        slug: p.slug,
        title: p.title,
        sellerName: p.sellerName || 'Utkal Heritage Crafts',
        image: p.images?.[0] || '',
        price: p.price,
        originalPrice: p.originalPrice || p.price,
        rating: p.rating || 4.8,
        reviewCount: p.reviewCount || 142,
        material: p.material || 'Pure Silk · Free Size',
        qty: this.qty(),
      })
    }
    this.added.set(true)
    window.setTimeout(() => this.added.set(false), 2000)
  }

  handleBuyNow(slug: string): void {
    if (!this.authModal.isLoggedIn()) {
      this.authModal.open()
      return
    }
    const p = this.product()
    if (!p) return
    this.checkout.startCheckout({
      id: p.id,
      slug: p.slug || slug,
      title: p.title,
      sellerName: p.sellerName || 'Utkal Heritage Crafts',
      image: p.images?.[0] || '',
      price: p.price,
      originalPrice: p.originalPrice || p.price,
      rating: p.rating || 4.8,
      reviewCount: p.reviewCount || 142,
      material: p.material || 'Pure Silk · Free Size',
      qty: this.qty(),
    })
    this.router.navigate(['/checkout'])
  }

  checkPin(): void {
    const pin = this.pinInput().trim()
    if (!/^\d{6}$/.test(pin)) {
      this.pinError.set(true)
      this.pinStatus.set('Please enter a valid 6-digit Indian PIN code.')
      return
    }
    this.pinError.set(false)
    this.pinStatus.set(`Delivery available to ${pin} · Free Delivery in 4–6 days`)
  }

  closeModals(): void {
    this.sizeGuideOpen.set(false)
    this.activeModal.set(null)
  }

  modalTitle(): string {
    if (this.sizeGuideOpen()) return 'Saree Size & Measurement Guide'
    switch (this.activeModal()) {
      case 'bank': return 'Bank & Card Offers'
      case 'emi': return 'EMI Options'
      case 'return': return 'Return & Refund Policy'
      case 'cod': return 'Cash on Delivery'
      case 'support': return 'Customer Support'
      default: return ''
    }
  }

  modalBody(): string {
    if (this.sizeGuideOpen()) {
      return 'Standard Odisha handloom saree length is 5.5 metres with an unstitched 0.8 metre matching blouse piece (6.3 metres total). Width: 1.15 metres.'
    }
    switch (this.activeModal()) {
      case 'bank': return 'Up to 10% instant discount on select bank debit and credit cards for eligible handloom purchases.'
      case 'emi': return 'No-Cost EMI available on select banks for orders above ₹3,000 across 3 and 6 month tenures.'
      case 'return': return 'Easy 7-day return for unused products with original tags and handloom weave intact.'
      case 'cod': return 'Cash on Delivery is available on eligible PIN codes for orders up to ₹25,000.'
      case 'support': return 'Reach ODOP Odisha Buyer Support at support@odop-odisha.example or through your Orders dashboard.'
      default: return ''
    }
  }
}
