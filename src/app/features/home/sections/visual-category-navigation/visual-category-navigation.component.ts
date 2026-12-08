import { ChangeDetectionStrategy, Component } from '@angular/core'
import { RouterLink } from '@angular/router'
import { VISUAL_CATEGORY_LIST } from '../../../../core/data/taxonomy.data'
import { CategoryIconComponent } from '../../../../shared/components/category-icon/category-icon.component'

@Component({
  selector: 'odop-visual-category-navigation',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CategoryIconComponent, RouterLink],
  template: `
    <section class="odop-visual-category-section" id="crafts" aria-labelledby="visual-categories-heading">
      <div class="odop-container">
        <h2 id="visual-categories-heading">Explore by Category.</h2>
        <nav aria-label="Explore products by category">
          <ul class="odop-visual-category-list">
            @for (category of categories; track category.id) {
              <li>
                <a class="odop-visual-category-link" [routerLink]="category.href">
                  <odop-category-icon [category]="category" />
                  <span>{{ category.label }}</span>
                </a>
              </li>
            }
          </ul>
        </nav>
      </div>
    </section>
  `,
})
export class VisualCategoryNavigationComponent {
  readonly categories = VISUAL_CATEGORY_LIST
}
