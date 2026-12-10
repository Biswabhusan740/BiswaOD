import { ChangeDetectionStrategy, Component } from '@angular/core'
import { RouterLink } from '@angular/router'
import { ArrowRight, LucideAngularModule } from 'lucide-angular'
import { SellerHeaderComponent } from './seller-header/seller-header.component'
import { FooterComponent } from '../footer/footer.component'

const JOURNEY_STAGES = [
  { id: 'registration', num: '01', title: 'Create and verify your seller account' },
  { id: 'listing', num: '02', title: 'Build your digital product catalogue' },
  { id: 'orders', num: '03', title: 'Receive and confirm customer orders' },
  { id: 'shipping', num: '04', title: 'Generate labels and schedule pickup' },
  { id: 'settlements', num: '05', title: 'Transparent earnings and settlements' },
  { id: 'returns', num: '06', title: 'Structured returns and refund handling' },
  { id: 'growth', num: '07', title: 'Insights and heritage showcase opportunities' },
  { id: 'training', num: '08', title: 'Onboarding guidance and seller support' },
]

@Component({
  selector: 'odop-storage-shipping',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, LucideAngularModule, SellerHeaderComponent, FooterComponent],
  template: `
    <odop-seller-header />

    <main id="sp-main" tabindex="-1" class="sp-page">
      <!-- FROM YOUR WORKSHOP TO THEIR DOORSTEP (8-step horizontal timeline) -->
      <section id="how-to-sell" class="sp-section sp-section--white" aria-labelledby="sp-journey-heading">
        <div class="sp-container sp-timeline-layout">
          <div class="sp-timeline-intro">
            <h2 id="sp-journey-heading">From Your Workshop <em>to Their Doorstep</em></h2>
            <p>A simple and guided journey to help you sell, fulfil and grow on ODOP.</p>
          </div>

          <div class="sp-timeline-track">
            <div class="sp-timeline-steps">
              @for (stage of journeyStages; track stage.id) {
                <div class="sp-timeline-step">
                  <span class="sp-timeline-circle" aria-hidden="true">{{ stage.num }}</span>
                  <span class="sp-timeline-num">{{ stage.num }}</span>
                  <span class="sp-timeline-label">{{ stage.title }}</span>
                </div>
              }
            </div>
            <div class="sp-timeline-cta">
              <a class="sp-btn-primary" routerLink="/seller/register">
                <span>Explore the Detailed Journey</span>
                <lucide-icon [img]="ArrowRight" [size]="16" [strokeWidth]="1.75" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- 3-CARD RESOURCE STRIP -->
      <section class="sp-resource-strip" aria-label="Seller resources">
        <div class="sp-container sp-resource-grid">
          <a class="sp-resource-card" routerLink="/become-a-seller" fragment="documents">
            <img src="/images/weaver.webp" alt="Registration Readiness" width="88" height="68" loading="lazy" />
            <div>
              <h3>Registration Readiness</h3>
              <p>Get your documents and information ready.</p>
            </div>
            <lucide-icon [img]="ArrowRight" [size]="16" aria-hidden="true" class="sp-resource-arrow" />
          </a>
          <a class="sp-resource-card" routerLink="/become-a-seller" fragment="faq">
            <img src="/images/loom-hero.webp" alt="Your Seller Dashboard" width="88" height="68" loading="lazy" />
            <div>
              <h3>Your Seller Dashboard</h3>
              <p>Manage products, orders, shipments and earnings.</p>
            </div>
            <lucide-icon [img]="ArrowRight" [size]="16" aria-hidden="true" class="sp-resource-arrow" />
          </a>
          <a class="sp-resource-card" routerLink="/become-a-seller" fragment="training">
            <img src="/images/artisan-stage-weaving.jpg" alt="Assisted Onboarding" width="88" height="68" loading="lazy" />
            <div>
              <h3>Assisted Onboarding</h3>
              <p>Get support from authorised field officials.</p>
            </div>
            <lucide-icon [img]="ArrowRight" [size]="16" aria-hidden="true" class="sp-resource-arrow" />
          </a>
        </div>
      </section>
    </main>

    <odop-footer />
  `,
})
export class StorageShippingComponent {
  readonly ArrowRight = ArrowRight
  readonly journeyStages = JOURNEY_STAGES
}
