import { ChangeDetectionStrategy, Component } from '@angular/core'
import { ArrowRight, LucideAngularModule } from 'lucide-angular'
import { FEATURED_COLLECTIONS } from '../../../../core/data/home.data'
import { PremiumBackgroundComponent } from '../../../../shared/components/premium-background/premium-background.component'
import { ParallaxDirective } from '../../../../shared/directives/parallax.directive'
import { SectionHeadingComponent } from '../../../../shared/components/section-heading/section-heading.component'

@Component({
  selector: 'odop-featured-collections',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PremiumBackgroundComponent, SectionHeadingComponent, LucideAngularModule, ParallaxDirective],
  template: `
    <odop-premium-background>
      <section class="odop-section odop-featured-collections" id="collections" aria-labelledby="col-heading">
        <div class="odop-container">
          <odop-section-heading
            headingId="col-heading"
            title="Special"
            accent="Collections."
            description="Explore curated handloom, craft and gifting edits from across Odisha."
          />

          <div class="odop-collections-bento">
            @for (item of collections; track item.id) {
              <article class="odop-collection-card" [class.is-featured]="item.featured">
                <div class="odop-collection-media">
                  <img
                    [odopParallax]="$index % 2 === 0 ? 5 : -5"
                    [src]="item.image.src"
                    [alt]="item.image.alt"
                    [width]="item.image.width"
                    [height]="item.image.height"
                    loading="lazy"
                  />
                  <div class="odop-collection-scrim" aria-hidden="true"></div>
                </div>
                <div class="odop-collection-info">
                  <p class="odop-collection-count">{{ item.productCountLabel }}</p>
                  <h3>{{ item.title }}</h3>
                  <p class="odop-collection-desc">{{ item.description }}</p>
                  <a class="odop-text-cta is-light" [href]="item.href">
                    <span>{{ item.ctaLabel }}</span>
                    <lucide-icon [img]="ArrowRight" [size]="15" [strokeWidth]="1.75" aria-hidden="true" />
                  </a>
                </div>
              </article>
            }
          </div>
        </div>
      </section>
    </odop-premium-background>
  `,
})
export class FeaturedCollectionsComponent {
  readonly collections = FEATURED_COLLECTIONS
  readonly ArrowRight = ArrowRight
}
