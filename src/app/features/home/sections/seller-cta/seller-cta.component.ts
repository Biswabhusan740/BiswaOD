import { ChangeDetectionStrategy, Component } from '@angular/core'
import { RouterLink } from '@angular/router'
import { ArrowRight, Check, LucideAngularModule } from 'lucide-angular'
import { ParallaxDirective } from '../../../../shared/directives/parallax.directive'

@Component({
  selector: 'odop-seller-cta',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideAngularModule, ParallaxDirective, RouterLink],
  template: `
    <section class="odop-section-compact odop-container" id="become-a-seller" aria-labelledby="seller-cta-heading">
      <div class="odop-seller-banner">
        <div class="odop-seller-banner-copy">
          <h2 id="seller-cta-heading">Your Craft. Your Identity.<br /><em>A World of Opportunities.</em></h2>
          <p class="odop-seller-banner-description">
            Bring your craftsmanship to a wider audience. Join ODOP Odisha and connect your products with customers across India.
          </p>
          <ul class="odop-seller-benefits-list">
            @for (benefit of benefits; track benefit) {
              <li>
                <lucide-icon [img]="Check" [size]="15" [strokeWidth]="2" aria-hidden="true" />
                <span>{{ benefit }}</span>
              </li>
            }
          </ul>
          <div class="odop-seller-actions">
            <a class="odop-gold-btn" routerLink="/seller/register">
              <span>Become a Seller</span>
              <lucide-icon [img]="ArrowRight" [size]="16" [strokeWidth]="1.75" aria-hidden="true" />
            </a>
            <a class="odop-outline-light-btn" routerLink="/become-a-seller">
              <span>Learn How It Works</span>
            </a>
          </div>
        </div>
        <div class="odop-seller-banner-media">
          <img
            [odopParallax]="4"
            src="/images/weaver.webp"
            alt="Master Odisha artisan weaving at a traditional handloom"
            width="512"
            height="512"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  `,
})
export class SellerCtaComponent {
  readonly ArrowRight = ArrowRight
  readonly Check = Check
  readonly benefits = [
    'Your Digital Storefront',
    'Wider Market Reach',
    'Simplified Order Management',
    'Transparent Settlements',
  ]
}
