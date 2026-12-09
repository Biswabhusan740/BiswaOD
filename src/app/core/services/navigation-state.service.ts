import { Injectable, computed, signal } from '@angular/core'
import type { DrawerCategory } from '../data/navigation.data'

@Injectable({ providedIn: 'root' })
export class NavigationStateService {
  readonly drawerOpen = signal(false)
  readonly selectedCategory = signal<DrawerCategory | null>(null)
  readonly isSubmenuOpen = computed(() => this.selectedCategory() !== null)

  private previousFocusElement: HTMLElement | null = null
  private savedScrollPosition = 0

  openDrawer(triggerElement?: HTMLElement | null): void {
    if (this.drawerOpen()) return
    this.previousFocusElement =
      triggerElement ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null)
    this.selectedCategory.set(null)
    this.drawerOpen.set(true)
    this.lockBodyScroll()
  }

  closeDrawer(): void {
    if (!this.drawerOpen()) return
    this.drawerOpen.set(false)
    this.selectedCategory.set(null)
    this.unlockBodyScroll()
    this.restoreFocus()
  }

  toggleDrawer(triggerElement?: HTMLElement | null): void {
    if (this.drawerOpen()) {
      this.closeDrawer()
    } else {
      this.openDrawer(triggerElement)
    }
  }

  selectCategory(category: DrawerCategory): void {
    this.selectedCategory.set(category)
  }

  backToMainMenu(): void {
    this.selectedCategory.set(null)
  }

  private lockBodyScroll(): void {
    if (typeof document === 'undefined') return
    this.savedScrollPosition = window.scrollY
    document.body.style.overflow = 'hidden'
  }

  private unlockBodyScroll(): void {
    if (typeof document === 'undefined') return
    document.body.style.overflow = ''
  }

  private restoreFocus(): void {
    const el = this.previousFocusElement
    this.previousFocusElement = null
    if (el && typeof el.focus === 'function') {
      requestAnimationFrame(() => el.focus())
    }
  }
}
