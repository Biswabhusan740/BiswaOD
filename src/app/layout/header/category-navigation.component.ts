import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core'
import { RouterLink } from '@angular/router'
import { ChevronDown, LucideAngularModule, X } from 'lucide-angular'
import type { MegaMenuData, MegaMenuKey } from '../../core/data/taxonomy.data'
import { MegaMenuComponent } from './mega-menu.component'
import template from './category-navigation.component.html?raw'

@Component({
  selector: 'odop-category-navigation',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideAngularModule, MegaMenuComponent, RouterLink],
  template,
})
export class CategoryNavigationComponent {
  @Input() activeMegaMenu: MegaMenuKey | null = null
  @Input() mobileNavOpen = false
  @Input() activeMenu: MegaMenuData | null = null

  @Output() menuToggled = new EventEmitter<MegaMenuKey>()
  @Output() mobileNavToggled = new EventEmitter<void>()
  @Output() navigationClosed = new EventEmitter<void>()

  readonly ChevronDown = ChevronDown
  readonly X = X

  toggleMenu(key: MegaMenuKey): void {
    this.menuToggled.emit(key)
  }
}
