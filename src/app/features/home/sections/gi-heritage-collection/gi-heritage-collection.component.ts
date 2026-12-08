import { ChangeDetectionStrategy, Component } from '@angular/core'
import { ArrowRight, LucideAngularModule } from 'lucide-angular'
import { ParallaxDirective } from '../../../../shared/directives/parallax.directive'

@Component({
  selector: 'odop-gi-heritage-collection',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideAngularModule, ParallaxDirective],
  template: `
    <section class="odop-section odop-linen-band odop-gi-section" id="gi-heritage" aria-labelledby="gi-heading">
      <div class="odop-container odop-gi-grid">
        <div class="odop-gi-media">
          <img
            [odopParallax]="4"
            src="/images/ikat.webp"
            alt="Close-up of geographically distinctive Odisha handwoven ikat motifs"
            width="512"
            height="512"
            loading="lazy"
          />
        </div>
        <div class="odop-gi-copy">
          <h2 id="gi-heading">
            Heritage,<br />
            <em>Authentically Odisha.</em>
          </h2>
          <p class="odop-gi-desc">
            Explore Odisha’s distinctive craft traditions and learn where their techniques and materials come from. GI status is shown only on products marked as verified.
          </p>
          <a class="odop-text-cta" href="#best-sellers">
            <span>Discover GI Collections</span>
            <lucide-icon [img]="ArrowRight" [size]="15" [strokeWidth]="1.75" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  `,
})
export class GiHeritageCollectionComponent {
  readonly ArrowRight = ArrowRight
}
