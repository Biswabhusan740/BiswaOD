import { ChangeDetectionStrategy, Component } from '@angular/core'
import { RouterOutlet } from '@angular/router'
import { BuyerAuthModalComponent } from './shared/components/buyer-auth-modal/buyer-auth-modal.component'
import template from './app.component.html?raw'

@Component({
  selector: 'odop-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, BuyerAuthModalComponent],
  template,
})
export class AppComponent {}
