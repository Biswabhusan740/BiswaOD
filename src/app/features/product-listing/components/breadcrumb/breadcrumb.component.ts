import { ChangeDetectionStrategy, Component, Input } from '@angular/core'
import { RouterLink } from '@angular/router'
import type { PlpBreadcrumb } from '../../models/plp.model'

@Component({
  selector: 'odop-plp-breadcrumb',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <nav class="plp-breadcrumb" aria-label="Breadcrumb">
      <ol class="plp-breadcrumb-list">
        @for (crumb of crumbs; track crumb.label; let last = $last) {
          <li class="plp-breadcrumb-item">
            @if (crumb.href && !last) {
              <a class="plp-breadcrumb-link" [routerLink]="crumb.href">{{ crumb.label }}</a>
            } @else {
              <span class="plp-breadcrumb-current" [attr.aria-current]="last ? 'page' : null">{{ crumb.label }}</span>
            }
            @if (!last) {
              <span class="plp-breadcrumb-sep" aria-hidden="true">/</span>
            }
          </li>
        }
      </ol>
    </nav>
  `,
})
export class BreadcrumbComponent {
  @Input({ required: true }) crumbs!: PlpBreadcrumb[]
}
