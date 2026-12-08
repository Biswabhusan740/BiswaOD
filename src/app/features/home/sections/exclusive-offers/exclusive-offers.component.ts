import { ChangeDetectionStrategy, Component } from '@angular/core'
import { ArrowRight, LucideAngularModule } from 'lucide-angular'
import { EXCLUSIVE_OFFERS } from '../../../../core/data/home.data'
import { ParallaxDirective } from '../../../../shared/directives/parallax.directive'

@Component({
  selector: 'odop-exclusive-offers',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideAngularModule, ParallaxDirective],
  template: `
    <section class="odop-section-compact odop-container" id="offers" aria-labelledby="offer-heading">
      <div class="odop-offers-heading">
        <div>
          <h2 id="offer-heading">The <em>Sale Edit.</em></h2>
        </div>
        <a class="odop-offers-view-all" href="#best-sellers">
          <span>View all offers</span>
          <lucide-icon [img]="ArrowRight" [size]="16" [strokeWidth]="1.75" aria-hidden="true" />
        </a>
      </div>

      <div class="odop-offers-grid">
        @for (offer of offers; track offer.id) {
          <article class="odop-offer-card" [class.is-secondary]="$index === 1">
            <img
              class="odop-offer-image"
              [odopParallax]="$index === 0 ? 4 : -4"
              [src]="offer.image.src"
              [alt]="offer.image.alt"
              [width]="offer.image.width"
              [height]="offer.image.height"
              loading="lazy"
            />
            <div class="odop-offer-shade" aria-hidden="true"></div>
            <div class="odop-offer-frame" aria-hidden="true"></div>
            <div class="odop-offer-content">
              <p class="odop-offer-discount">{{ offer.discountLabel }}</p>
              <h3>{{ offer.headline }}</h3>
              <p class="odop-offer-desc">{{ offer.description }}</p>
              <p class="odop-offer-scope">{{ offer.applicableCollection }}</p>
              <a class="odop-offer-cta" [href]="offer.href">
                <span>{{ offer.ctaLabel }}</span>
                <lucide-icon [img]="ArrowRight" [size]="16" [strokeWidth]="1.75" aria-hidden="true" />
              </a>
            </div>
          </article>
        }
      </div>
    </section>
  `,
})
export class ExclusiveOffersComponent {
  readonly offers = EXCLUSIVE_OFFERS
  readonly ArrowRight = ArrowRight
}
