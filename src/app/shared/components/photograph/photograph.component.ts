import { NgOptimizedImage } from '@angular/common'
import { ChangeDetectionStrategy, Component, Input, signal } from '@angular/core'
import type { Photograph } from '../../../core/models/editorial.model'

@Component({
  selector: 'odop-photo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgOptimizedImage],
  template: `
    @if (failed() !== image.src) {
      <picture>
        @if (image.mobile; as mobile) {
          <source media="(max-width: 640px)" [srcset]="mobile" />
        }
        <img
          [ngSrc]="image.src"
          fill
          [alt]="image.alt"
          [priority]="priority"
          (error)="failed.set(image.src)"
        />
      </picture>
    } @else {
      <span class="photo-fallback" role="img" [attr.aria-label]="image.alt">
        Photograph unavailable
      </span>
    }
  `,
})
export class PhotographComponent {
  @Input({ required: true }) image!: Photograph
  @Input() priority = false
  readonly failed = signal('')
}
