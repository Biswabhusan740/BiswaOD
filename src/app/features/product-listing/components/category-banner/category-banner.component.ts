import { ChangeDetectionStrategy, Component, Input } from '@angular/core'
import type { PlpCategoryBanner } from '../../models/plp.model'

@Component({
  selector: 'odop-category-banner',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="plp-category-banner" [attr.aria-label]="banner.subtitle + ' category banner'">
      <div class="plp-banner-image-wrap" aria-hidden="true">
        <img
          class="plp-banner-image"
          [src]="banner.image"
          [alt]="banner.imageAlt"
          loading="eager"
          decoding="async"
          fetchpriority="high"
        />
        <div class="plp-banner-scrim"></div>
      </div>
      <div class="plp-banner-content">
        <p class="plp-banner-eyebrow">{{ banner.subtitle }}</p>
        <h1 class="plp-banner-title">{{ banner.title }}</h1>
        <p class="plp-banner-description">{{ banner.description }}</p>
      </div>
    </div>
  `,
})
export class CategoryBannerComponent {
  @Input({ required: true }) banner!: PlpCategoryBanner
}
