import { Component, Input } from '@angular/core'
import template from './premium-background.component.html?raw'
import './premium-background.component.scss'

@Component({
  selector: 'odop-premium-background',
  standalone: true,
  template,
})
export class PremiumBackgroundComponent {
  @Input() animated = true
}
