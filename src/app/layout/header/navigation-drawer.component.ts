import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  ViewChild,
  effect,
  inject,
  signal,
} from '@angular/core'
import { RouterLink } from '@angular/router'
import { LucideAngularModule, Minus, Plus, X } from 'lucide-angular'
import {
  DRAWER_CATEGORIES,
  DRAWER_DISCOVER_ITEMS,
  DRAWER_EXPERIENCE_ODISHA_ITEMS,
  DRAWER_HELP_ITEMS,
  DRAWER_OFFERS_ITEMS,
  getActivePriorityCampaign,
} from '../../core/data/navigation.data'
import { NavigationStateService } from '../../core/services/navigation-state.service'
import template from './navigation-drawer.component.html?raw'

@Component({
  selector: 'odop-navigation-drawer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideAngularModule, RouterLink],
  template,
})
export class NavigationDrawerComponent {
  readonly navState = inject(NavigationStateService)

  readonly X = X
  readonly Plus = Plus
  readonly Minus = Minus

  readonly priorityCampaign = getActivePriorityCampaign()
  readonly discoverItems = DRAWER_DISCOVER_ITEMS
  readonly categories = DRAWER_CATEGORIES
  readonly experienceOdishaItems = DRAWER_EXPERIENCE_ODISHA_ITEMS
  readonly offersItems = DRAWER_OFFERS_ITEMS
  readonly helpItems = DRAWER_HELP_ITEMS

  readonly expandedCategoryId = signal<string | null>(null)

  @ViewChild('drawerPanel') private drawerPanel?: ElementRef<HTMLElement>
  @ViewChild('closeBtn') private closeBtn?: ElementRef<HTMLButtonElement>

  constructor() {
    effect(() => {
      if (this.navState.drawerOpen()) {
        this.expandedCategoryId.set(null)
        requestAnimationFrame(() => {
          this.closeBtn?.nativeElement.focus()
        })
      }
    })
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.navState.drawerOpen()) {
      this.navState.closeDrawer()
    }
  }

  @HostListener('document:keydown.tab', ['$event'])
  onTabKey(event: Event): void {
    if (!this.navState.drawerOpen() || !(event instanceof KeyboardEvent)) return
    const panel = this.drawerPanel?.nativeElement
    if (!panel) return

    const focusables = Array.from(
      panel.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    ).filter(el => el.offsetParent !== null)

    if (focusables.length === 0) return

    const first = focusables[0]
    const last = focusables[focusables.length - 1]
    const active = document.activeElement

    if (event.shiftKey && active === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && active === last) {
      event.preventDefault()
      first.focus()
    }
  }

  toggleCategory(categoryId: string): void {
    this.expandedCategoryId.update(current => (current === categoryId ? null : categoryId))
  }

  close(): void {
    this.navState.closeDrawer()
  }
}
