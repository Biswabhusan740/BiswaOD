import { ChangeDetectionStrategy, Component, Input } from '@angular/core'

@Component({
  selector: 'odop-section-heading',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="odop-sec-head" [class.is-centered]="centered" [class.is-light]="light">
      <h2 [id]="headingId || null">
        {{ title }}@if (accent) {<em>&nbsp;{{ accent }}</em>}
      </h2>
      @if (description) {
        <p class="odop-sec-desc">{{ description }}</p>
      }
    </div>
  `,
})
export class SectionHeadingComponent {
  @Input({ required: true }) title!: string
  @Input() accent = ''
  @Input() description = ''
  @Input() headingId = ''
  @Input() centered = false
  @Input() light = false
}
