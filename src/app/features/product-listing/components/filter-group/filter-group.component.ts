import { ChangeDetectionStrategy, Component, Input, OnInit, signal } from '@angular/core'

@Component({
  selector: 'odop-filter-group',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="plp-filter-group" [class.is-open]="open()">
      <button
        type="button"
        class="plp-filter-group-toggle"
        [attr.aria-expanded]="open()"
        [attr.aria-controls]="'filter-group-' + groupId"
        (click)="toggle()"
      >
        <span>{{ label }}</span>
        @if (activeCount > 0) {
          <span class="plp-filter-active-badge" aria-label="{{ activeCount }} selected">{{ activeCount }}</span>
        }
        <svg class="plp-filter-chevron" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
          <path d="m4 6 4 4 4-4" />
        </svg>
      </button>

      @if (open()) {
        <div class="plp-filter-group-body" [id]="'filter-group-' + groupId" role="group" [attr.aria-label]="label + ' filters'">
          <ng-content />
        </div>
      }
    </div>
  `,
})
export class FilterGroupComponent implements OnInit {
  @Input({ required: true }) label!: string
  @Input() groupId = ''
  @Input() activeCount = 0
  @Input() defaultOpen = true

  readonly open = signal(true)

  ngOnInit() {
    this.open.set(this.defaultOpen)
  }

  toggle(): void {
    this.open.update(value => !value)
  }
}
