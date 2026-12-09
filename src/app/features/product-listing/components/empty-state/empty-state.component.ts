import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core'
import { Search, LucideAngularModule } from 'lucide-angular'

@Component({
  selector: 'odop-plp-empty-state',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideAngularModule],
  template: `
    <div class="plp-empty-state" role="status" aria-live="polite">
      <div class="plp-empty-icon" aria-hidden="true">
        <lucide-icon [img]="Search" [size]="40" [strokeWidth]="1.4" aria-hidden="true" />
      </div>
      <h2 class="plp-empty-title">{{ title }}</h2>
      <p class="plp-empty-description">{{ description }}</p>
      @if (showClearFilters) {
        <button type="button" class="plp-empty-cta" (click)="clearFilters.emit()">
          Clear all filters
        </button>
      }
    </div>
  `,
})
export class EmptyStateComponent {
  @Input() title = 'No products found'
  @Input() description = 'Try adjusting your filters or exploring another category.'
  @Input() showClearFilters = true
  @Output() readonly clearFilters = new EventEmitter<void>()

  readonly Search = Search
}
