import { ChangeDetectionStrategy, Component } from '@angular/core'
import { ArrowRight, BadgeCheck, LucideAngularModule } from 'lucide-angular'
import { FEATURED_SELLERS } from '../../../../core/data/home.data'
import { ParallaxDirective } from '../../../../shared/directives/parallax.directive'
import { SectionHeadingComponent } from '../../../../shared/components/section-heading/section-heading.component'

@Component({
  selector: 'odop-featured-sellers',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SectionHeadingComponent, LucideAngularModule, ParallaxDirective],
  template: `
    <section class="odop-section odop-linen-band" id="featured-sellers" aria-labelledby="sellers-heading">
      <div class="odop-container">
        <odop-section-heading
          headingId="sellers-heading"
          title="Meet the Hands Behind"
          accent="the Heritage."
          description="Meet Odisha’s weavers, artisans and craft collectives, and discover the skills behind their work."
        />

        <div class="odop-sellers-grid">
          @for (seller of sellers; track seller.id) {
            <article class="odop-seller-card">
              <div class="odop-seller-media">
                <img
                  [odopParallax]="$index % 2 === 0 ? 4 : -4"
                  [src]="seller.image.src"
                  [alt]="seller.image.alt"
                  [width]="seller.image.width"
                  [height]="seller.image.height"
                  loading="lazy"
                />
              </div>
              <div class="odop-seller-body">
                <div class="odop-seller-badge-row">
                  <span class="odop-seller-type">{{ seller.type }}</span>
                  @if (seller.verified) {
                    <span class="odop-seller-verified">
                      <lucide-icon [img]="BadgeCheck" [size]="14" [strokeWidth]="1.75" aria-hidden="true" />
                      Verified
                    </span>
                  }
                </div>
                <h3>{{ seller.name }}</h3>
                <p class="odop-seller-meta">{{ seller.district }} · {{ seller.primaryCraft }}</p>
                <a class="odop-text-cta" href="#best-sellers">
                  <span>Explore Seller Store</span>
                  <lucide-icon [img]="ArrowRight" [size]="15" [strokeWidth]="1.75" aria-hidden="true" />
                </a>
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class FeaturedSellersComponent {
  readonly sellers = FEATURED_SELLERS
  readonly ArrowRight = ArrowRight
  readonly BadgeCheck = BadgeCheck
}
