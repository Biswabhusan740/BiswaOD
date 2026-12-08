import { ChangeDetectionStrategy, Component, Input } from '@angular/core'
import type { HeroSlide } from '../../hero-slide.model'
import { HeroContentComponent } from '../hero-content/hero-content.component'
import { HeroImageLayersComponent } from '../hero-image-layers/hero-image-layers.component'
import template from './hero-slide.component.html?raw'

@Component({
  selector: 'odop-hero-slide',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [HeroImageLayersComponent, HeroContentComponent],
  template,
})
export class HeroSlideComponent {
  @Input({ required: true }) slide!: HeroSlide
  @Input() active = false
  @Input() isFirst = false
  @Input() total = 4
}
