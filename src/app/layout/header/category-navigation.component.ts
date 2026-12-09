import { ChangeDetectionStrategy, Component, ElementRef, ViewChild, inject } from '@angular/core'
import { RouterLink, RouterLinkActive } from '@angular/router'
import { LucideAngularModule, Menu } from 'lucide-angular'
import { PRIMARY_NAV_ITEMS } from '../../core/data/navigation.data'
import { NavigationStateService } from '../../core/services/navigation-state.service'
import { NavigationDrawerComponent } from './navigation-drawer.component'
import template from './category-navigation.component.html?raw'

@Component({
  selector: 'odop-category-navigation',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideAngularModule, NavigationDrawerComponent, RouterLink, RouterLinkActive],
  template,
})
export class CategoryNavigationComponent {
  readonly navState = inject(NavigationStateService)
  readonly Menu = Menu
  readonly primaryNavItems = PRIMARY_NAV_ITEMS

  @ViewChild('allTrigger') private allTrigger?: ElementRef<HTMLButtonElement>

  toggleDrawer(): void {
    this.navState.toggleDrawer(this.allTrigger?.nativeElement)
  }
}
