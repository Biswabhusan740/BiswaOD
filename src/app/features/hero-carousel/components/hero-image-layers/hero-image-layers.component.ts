import { ChangeDetectionStrategy, Component, Input } from '@angular/core'
import type { HeroSlide } from '../../hero-slide.model'
import template from './hero-image-layers.component.html?raw'

@Component({
  selector: 'odop-hero-image-layers',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template,
})
export class HeroImageLayersComponent {
  @Input({ required: true }) slide!: HeroSlide
  @Input() isFirst = false
}
