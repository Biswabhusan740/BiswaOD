import { ChangeDetectionStrategy, Component } from '@angular/core'
import { RouterLink } from '@angular/router'
import { ArrowRight, LucideAngularModule } from 'lucide-angular'
import { ParallaxDirective } from '../../../../shared/directives/parallax.directive'

@Component({
  selector: 'odop-handicraft-showcase',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideAngularModule, ParallaxDirective, RouterLink],
  template: `
    <section
      class="odop-exhibition-section"
      id="handicraft-showcase"
      aria-labelledby="handicraft-heading"
    >
      <article class="odop-handicraft-exhibition">
        <div class="odop-exhibition-background" [odopParallax]="5" aria-hidden="true"></div>

        <div class="odop-exhibition-container">
          <div class="odop-exhibition-content">
            <h2 id="handicraft-heading">
              <em>The Soul of</em>
              <strong class="odop-exhibition-accent">Odisha</strong>
            </h2>

            <p class="odop-exhibition-description">
              A curated showcase of Odisha’s living arts — from Pattachitra<br class="odop-exhibition-line-break" />
              storytelling to terracotta, Dhokra and timeless stone carvings.
            </p>

            <a class="odop-exhibition-cta" routerLink="/shop/handicrafts">
              <span>Explore the Exhibition</span>
              <lucide-icon [img]="ArrowRight" [size]="20" [strokeWidth]="1.6" aria-hidden="true" />
            </a>
          </div>
        </div>
      </article>
    </section>
  `,
})
export class HandicraftShowcaseComponent {
  readonly ArrowRight = ArrowRight
}
