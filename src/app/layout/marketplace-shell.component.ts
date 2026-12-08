import { ChangeDetectionStrategy, Component } from '@angular/core'
import { RouterOutlet } from '@angular/router'
import { FooterComponent } from '../features/footer/footer.component'
import { NavbarComponent } from './header/header.component'

@Component({
  selector: 'odop-marketplace-shell',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FooterComponent, NavbarComponent, RouterOutlet],
  template: `
    <odop-navbar />
    <router-outlet />
    <odop-footer />
  `,
})
export class MarketplaceShellComponent {}
