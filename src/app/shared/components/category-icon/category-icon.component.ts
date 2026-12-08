import { ChangeDetectionStrategy, Component, Input } from '@angular/core'
import type { VisualCategoryData } from '../../../core/data/taxonomy.data'

@Component({
  selector: 'odop-category-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span class="odop-visual-category-image">
      <img
        [src]="category.image.src"
        [alt]="category.image.alt"
        [width]="category.image.width"
        [height]="category.image.height"
        [style.object-position]="category.imagePosition ?? 'center'"
        loading="lazy"
      />
    </span>
  `,
})
export class CategoryIconComponent {
  @Input({ required: true }) category!: VisualCategoryData
}
