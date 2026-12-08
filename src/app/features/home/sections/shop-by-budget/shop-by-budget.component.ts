import { CurrencyPipe } from '@angular/common'
import { ChangeDetectionStrategy, Component, OnDestroy, inject, signal } from '@angular/core'
import { ArrowUpRight, Check, Copy, LucideAngularModule } from 'lucide-angular'
import { BUDGET_PROMOTION_IMAGE, BUDGET_TIERS } from '../../../../core/data/home.data'
import type { BudgetTier } from '../../../../core/models/home.model'
import { BudgetFilterService } from '../../../../shared/services/budget-filter.service'
import { ParallaxDirective } from '../../../../shared/directives/parallax.directive'
import { PremiumBackgroundComponent } from '../../../../shared/components/premium-background/premium-background.component'

@Component({
  selector: 'odop-shop-by-budget',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CurrencyPipe, LucideAngularModule, ParallaxDirective, PremiumBackgroundComponent],
  template: `
    <odop-premium-background>
      <section
        class="odop-container odop-budget-section"
        id="shop-by-budget"
        aria-labelledby="budget-heading"
      >
        <article class="odop-budget-offer">
          <div class="odop-budget-banner-pattern" aria-hidden="true"></div>
          <div class="odop-budget-banner-light" aria-hidden="true"></div>
          <div class="odop-budget-banner-image" aria-hidden="true">
            <img
              [odopParallax]="2"
              [src]="promotionImage"
              alt=""
              width="896"
              height="1200"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div class="odop-budget-offer-content">
            <div class="odop-budget-offer-message">
              <h2>Get <strong>10% Off</strong></h2>
              <p>on your first order</p>
            </div>

            <span class="odop-budget-offer-divider" aria-hidden="true"></span>

            <div class="odop-budget-coupon">
              <button
                class="odop-budget-coupon-button"
                type="button"
                [attr.aria-label]="copied() ? 'Coupon code copied' : 'Copy coupon code WELCOME10'"
                (click)="copyCoupon()"
              >
                <span>{{ copied() ? 'Code copied!' : 'Use Code:' }}</span>
                @if (!copied()) {
                  <strong>{{ couponCode }}</strong>
                  <lucide-icon [img]="Copy" [size]="16" [strokeWidth]="1.6" aria-hidden="true" />
                } @else {
                  <lucide-icon [img]="Check" [size]="18" [strokeWidth]="2" aria-hidden="true" />
                }
              </button>
              <span class="odop-budget-sr-only" aria-live="polite">
                {{ copied() ? 'Coupon copied to clipboard' : copyFailed() ? 'Copy unavailable' : '' }}
              </span>
              @if (copyFailed()) {
                <small class="odop-budget-coupon-error" role="status">
                  Copy unavailable. Use WELCOME10 at checkout.
                </small>
              }
            </div>
          </div>
        </article>

        <header class="odop-budget-header">
          <h2 id="budget-heading">Beautiful Finds for <em>Every Budget.</em></h2>
        </header>

        <div class="odop-budget-grid">
          @for (tier of tiers; track tier.id) {
            <a
              class="odop-budget-card"
              [class.is-active]="budgetFilter.maxPrice() === tier.maxPrice"
              [attr.aria-current]="budgetFilter.maxPrice() === tier.maxPrice ? 'true' : null"
              [attr.aria-label]="'Shop products under ₹' + tier.maxPrice"
              [href]="tier.href"
              (click)="selectBudget(tier)"
            >
              <span class="odop-budget-card-light" aria-hidden="true"></span>
              <div [class]="'odop-budget-card-image ' + tier.imageClass">
                <img
                  [odopParallax]="4"
                  [src]="tier.image.src"
                  [alt]="tier.image.alt"
                  [width]="tier.image.width"
                  [height]="tier.image.height"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <span class="odop-budget-card-arrow" aria-hidden="true">
                <lucide-icon [img]="ArrowUpRight" [size]="22" [strokeWidth]="1.6" />
              </span>
              <span class="odop-budget-label">SHOP UNDER</span>
              <span class="odop-budget-price">
                {{ tier.maxPrice | currency: 'INR' : 'symbol' : '1.0-0' : 'en-IN' }}
              </span>
              <span class="odop-budget-gold-divider" aria-hidden="true"></span>
              <span class="odop-budget-description">{{ tier.subtitle }}</span>
            </a>
          }
        </div>

        @if (budgetFilter.maxPrice(); as maxPrice) {
          <div class="odop-budget-filter-state" role="status">
            <span>
              Showing arrivals under {{ maxPrice | currency: 'INR' : 'symbol' : '1.0-0' : 'en-IN' }}
            </span>
            <button type="button" (click)="clearBudgetFilter()">Clear price filter</button>
          </div>
        }

        <div class="odop-budget-divider" aria-hidden="true">
          <span></span>
          <svg viewBox="0 0 76 38" fill="none" stroke="currentColor" stroke-width="1.4">
            <path d="M38 2 55 19 38 36 21 19Z" />
            <path d="M38 10 47 19 38 28 29 19Z" />
            <path d="M38 15 42 19 38 23 34 19Z" />
            <path d="M21 19 13 11 5 19 13 27Z" />
            <path d="M55 19 63 11 71 19 63 27Z" />
          </svg>
          <span></span>
        </div>
      </section>
    </odop-premium-background>
  `,
})
export class ShopByBudgetComponent implements OnDestroy {
  readonly couponCode = 'WELCOME10'
  readonly copied = signal(false)
  readonly copyFailed = signal(false)
  readonly tiers = BUDGET_TIERS
  readonly promotionImage = BUDGET_PROMOTION_IMAGE
  readonly budgetFilter = inject(BudgetFilterService)
  readonly ArrowUpRight = ArrowUpRight
  readonly Check = Check
  readonly Copy = Copy

  private copyTimer?: number

  async copyCoupon(): Promise<void> {
    this.copyFailed.set(false)

    if (!navigator.clipboard?.writeText) {
      this.copyFailed.set(true)
      return
    }

    try {
      await navigator.clipboard.writeText(this.couponCode)
      this.copied.set(true)
      if (this.copyTimer !== undefined) window.clearTimeout(this.copyTimer)
      this.copyTimer = window.setTimeout(() => this.copied.set(false), 2500)
    } catch (error) {
      console.error('Unable to copy the welcome coupon code.', error)
      this.copyFailed.set(true)
    }
  }

  selectBudget(tier: BudgetTier): void {
    this.budgetFilter.setMaxPrice(tier.maxPrice)
  }

  clearBudgetFilter(): void {
    this.budgetFilter.clear()
  }

  ngOnDestroy(): void {
    if (this.copyTimer !== undefined) window.clearTimeout(this.copyTimer)
  }
}
