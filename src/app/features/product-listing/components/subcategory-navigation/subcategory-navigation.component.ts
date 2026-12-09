import { ChangeDetectionStrategy, Component, Input } from '@angular/core'
import { RouterLink, RouterLinkActive } from '@angular/router'
import type { PlpSubcategory } from '../../models/plp.model'

@Component({
  selector: 'odop-subcategory-navigation',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="plp-subcategory-nav" aria-label="Browse subcategories">
      <ul class="plp-subcategory-list">
        @for (sub of subcategories; track sub.id) {
          <li class="plp-subcategory-item">
            <a
              class="plp-subcategory-link"
              [routerLink]="sub.href"
              routerLinkActive="is-active"
              [attr.aria-label]="sub.label + (sub.count ? ' — ' + sub.count + ' products' : '')"
            >
              <span class="plp-subcategory-img-wrap">
                <img [src]="sub.image" [alt]="sub.imageAlt" loading="lazy" />
              </span>
              <span class="plp-subcategory-label">{{ sub.label }}</span>
              @if (sub.count) {
                <span class="plp-subcategory-count">{{ sub.count }}</span>
              }
            </a>
          </li>
        }
      </ul>
    </nav>
  `,
})
export class SubcategoryNavigationComponent {
  @Input({ required: true }) subcategories!: PlpSubcategory[]
}
