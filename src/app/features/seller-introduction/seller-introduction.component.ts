import { ChangeDetectionStrategy, Component } from '@angular/core'
import { RouterLink } from '@angular/router'
import { ArrowRight, LucideAngularModule, Store, Globe2, ClipboardList, Landmark } from 'lucide-angular'

@Component({
  selector: 'odop-seller-introduction',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, LucideAngularModule],
  template: `
    <main class="odop-seller-introduction">
      <section class="odop-seller-intro-hero">
        <div class="odop-container odop-seller-intro-hero-grid">
          <div class="odop-seller-intro-copy">
            <h1>Your Craft. Your Identity.<br /><em>A World of Opportunities.</em></h1>
            <p>
              Bring your craftsmanship to a wider audience. Join ODOP Odisha and connect your products with customers across India.
            </p>
            <div class="odop-seller-intro-actions">
              <a class="odop-gold-btn" routerLink="/seller/register">
                Become a Seller
                <lucide-icon [img]="ArrowRight" [size]="16" aria-hidden="true" />
              </a>
              <a class="odop-outline-light-btn" href="#how-it-works">Learn How It Works</a>
            </div>
          </div>
          <div class="odop-seller-intro-image">
            <img src="/images/weaver.webp" alt="Odisha handloom artisan working at a traditional loom" width="512" height="512" />
          </div>
        </div>
      </section>

      <section class="odop-section odop-container" aria-labelledby="seller-benefits-heading">
        <div class="odop-seller-page-heading">
          <h2 id="seller-benefits-heading">More than a marketplace.<br /><em>A path to grow.</em></h2>
        </div>
        <div class="odop-seller-benefits">
          @for (benefit of benefits; track benefit.title) {
            <article class="odop-seller-benefit">
              <lucide-icon [img]="benefit.icon" [size]="24" [strokeWidth]="1.7" aria-hidden="true" />
              <h3>{{ benefit.title }}</h3>
              <p>{{ benefit.detail }}</p>
            </article>
          }
        </div>
      </section>

      <section class="odop-seller-journey" id="how-it-works" aria-labelledby="seller-journey-heading">
        <div class="odop-container">
          <div class="odop-seller-page-heading">
            <h2 id="seller-journey-heading">From artisan to<br /><em>independent seller.</em></h2>
          </div>
          <ol class="odop-seller-steps">
            @for (step of steps; track step.title; let index = $index) {
              <li>
                <span class="odop-seller-step-number">0{{ index + 1 }}</span>
                <div>
                  <h3>{{ step.title }}</h3>
                  <p>{{ step.detail }}</p>
                </div>
              </li>
            }
          </ol>
          <p class="odop-seller-preview-note">
            Seller registration is in preview. Verification, OTP and settlement services will be available when onboarding opens.
          </p>
          <a class="odop-gold-btn" routerLink="/seller/register">
            Start Seller Registration
            <lucide-icon [img]="ArrowRight" [size]="16" aria-hidden="true" />
          </a>
        </div>
      </section>
    </main>
  `,
})
export class SellerIntroductionComponent {
  readonly ArrowRight = ArrowRight
  readonly benefits = [
    { title: 'Your Digital Storefront', detail: 'Present your work and its story to customers in one dedicated place.', icon: Store },
    { title: 'Wider Market Reach', detail: 'Introduce Odisha-made products to customers across India.', icon: Globe2 },
    { title: 'Simplified Order Management', detail: 'Keep product listings and customer orders organised.', icon: ClipboardList },
    { title: 'Transparent Settlements', detail: 'Clear order and settlement information as you grow.', icon: Landmark },
  ]
  readonly steps = [
    { title: 'Seller introduction', detail: 'Review benefits, eligibility and documents before applying.' },
    { title: 'Registration & OTP verification', detail: 'Add your contact details and choose your seller type.' },
    { title: 'Business & artisan details', detail: 'Tell us about your district, craft and business.' },
    { title: 'KYC & bank verification', detail: 'Provide applicable identity and settlement details.' },
    { title: 'Application review', detail: 'The ODOP team verifies your details and follows up if needed.' },
    { title: 'Seller dashboard', detail: 'Manage product listings, inventory, orders and settlements.' },
  ]
}
