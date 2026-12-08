import { ChangeDetectionStrategy, Component } from '@angular/core'
import { RouterLink } from '@angular/router'
import { ArrowRight, LucideAngularModule } from 'lucide-angular'
import { ParallaxDirective } from '../../../../shared/directives/parallax.directive'

@Component({
  selector: 'odop-sambalpuri-editorial',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ParallaxDirective, LucideAngularModule, RouterLink],
  template: `
    <section class="odop-sambalpuri-band" id="sambalpuri-editorial" aria-labelledby="sambalpuri-heading">
      <img
        class="odop-sambalpuri-backdrop"
        [odopParallax]="-8"
        src="/images/loom-hero.webp"
        alt="Woman wearing a Sambalpuri ikat saree beside a wooden loom"
        width="1536"
        height="1024"
        loading="lazy"
      />
      <div class="odop-sambalpuri-scrim" aria-hidden="true"></div>
      <div class="odop-container odop-sambalpuri-content">
        <h2 id="sambalpuri-heading">A Living Legacy,<br /><em>Woven for Today.</em></h2>
        <p class="odop-sambalpuri-desc">
          From the rhythm of the loom to everyday style, discover Odisha’s handwoven heritage for every wardrobe.
        </p>
        <div class="odop-sambalpuri-actions">
          <a class="odop-gold-btn" routerLink="/shop/clothing/womens-clothing">
            <span>Explore Women’s Edit</span>
            <lucide-icon [img]="ArrowRight" [size]="16" [strokeWidth]="1.75" aria-hidden="true" />
          </a>
          <a class="odop-sambalpuri-secondary" routerLink="/shop/clothing/mens-clothing">
            <span>Men &amp; Boys</span>
            <lucide-icon [img]="ArrowRight" [size]="16" [strokeWidth]="1.75" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  `,
})
export class SambalpuriEditorialComponent {
  readonly ArrowRight = ArrowRight
}
