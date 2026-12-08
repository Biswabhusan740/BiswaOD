import { ChangeDetectionStrategy, Component, Input } from '@angular/core'
import type { HeroSlide } from '../../hero-slide.model'
import template from './hero-content.component.html?raw'

@Component({
  selector: 'odop-hero-content',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template,
})
export class HeroContentComponent {
  @Input({ required: true }) slide!: HeroSlide
}
