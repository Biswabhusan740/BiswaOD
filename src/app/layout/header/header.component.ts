import { ChangeDetectionStrategy, Component, HostListener, ViewChild, computed, inject, signal } from '@angular/core'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { NavigationEnd, Router, RouterLink } from '@angular/router'
import { filter } from 'rxjs'
import {
  Bell,
  ChevronDown,
  Download,
  Gift,
  Headset,
  Heart,
  LucideAngularModule,
  Megaphone,
  Package,
  Search,
  ShoppingCart,
  Star,
  Store,
  User,
} from 'lucide-angular'
import { BEST_SELLER_PRODUCTS, MENS_WEAR_PRODUCTS, NEW_ARRIVAL_PRODUCTS } from '../../core/data/home.data'
import { CATEGORY_MENUS, MEGA_MENUS, type MegaMenuData, type MegaMenuKey } from '../../core/data/taxonomy.data'
import { CategoryNavigationComponent } from './category-navigation.component'
import { InfoDialogComponent } from '../../shared/components/info-dialog/info-dialog.component'
import template from './header.component.html?raw'

interface SearchResult {
  label: string
  category: string
  href: string
  fragment?: string
  searchText: string
}

@Component({
  selector: 'odop-navbar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CategoryNavigationComponent, LucideAngularModule, InfoDialogComponent, RouterLink],
  template,
})
export class NavbarComponent {
  readonly Search = Search
  readonly Bell = Bell
  readonly User = User
  readonly Heart = Heart
  readonly ShoppingCart = ShoppingCart
  readonly Package = Package
  readonly Star = Star
  readonly Gift = Gift
  readonly Headset = Headset
  readonly Megaphone = Megaphone
  readonly Download = Download
  readonly Store = Store
  readonly ChevronDown = ChevronDown
  private readonly router = inject(Router)
  readonly isSellerRoute = signal(this.isSellerUrl(this.router.url))
  readonly searchQuery = signal('')
  readonly accountMenuOpen = signal(false)
  readonly activeMegaMenu = signal<MegaMenuKey | null>(null)
  readonly mobileNavOpen = signal(false)
  readonly activeMenu = computed(() => {
    const key = this.activeMegaMenu()
    return key ? this.menuFor(key) : null
  })

  @ViewChild('navDialog') private dialog?: InfoDialogComponent

  constructor() {
    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe((event) => this.isSellerRoute.set(this.isSellerUrl(event.urlAfterRedirects)))
  }

  readonly helpDetail =
    'Our help centre is being prepared. For now, explore the category menus or browse the stories and craft guides on this page.'
  readonly accountDetail =
    'Customer accounts, saved addresses, wishlist sync and order tracking are part of the upcoming live marketplace release.'
  readonly wishlistDetail =
    'Your wishlist will be available when customer accounts are connected to the live marketplace.'
  readonly bagDetail =
    'The shopping bag is a preview in this experience. Checkout will be available when marketplace payments are connected.'
  readonly languageDetail =
    'English is selected for this preview. Additional language options will be available in the live marketplace.'

  private isSellerUrl(url: string): boolean {
    return /^\/(?:become-a-seller|seller)(?:\/|$)/.test(url)
  }

  private readonly searchableIndex: readonly SearchResult[] = [
    ...BEST_SELLER_PRODUCTS.map(product => ({
      label: product.title,
      category: `${product.category} · ${product.sellerName} · ${product.district}`,
      href: `/product/${product.id}`,
      searchText: `${product.title} ${product.category} ${product.sellerName} ${product.district} ${product.description} ${(product.tags ?? []).join(' ')}`,
    })),
    ...NEW_ARRIVAL_PRODUCTS.map(product => ({
      label: product.title,
      category: `${product.category} · ${product.sellerName} · ${product.district}`,
      href: `/product/${product.id}`,
      searchText: `${product.title} ${product.category} ${product.sellerName} ${product.district} ${product.description} ${(product.tags ?? []).join(' ')}`,
    })),
    ...MENS_WEAR_PRODUCTS.map(product => ({
      label: product.title,
      category: `${product.category} · ${product.sellerName} · ${product.district}`,
      href: `/product/${product.id}`,
      searchText: `${product.title} ${product.category} ${product.sellerName} ${product.district} ${product.description} ${(product.tags ?? []).join(' ')}`,
    })),
    ...Object.values(MEGA_MENUS).flatMap(menu =>
      menu.columns.flatMap(column =>
        column.links.map(link => ({
          label: link.label,
          category: `${menu.title} · ${column.title}`,
          href: link.href,
          fragment: link.fragment,
          searchText: `${link.label} ${menu.title} ${column.title}`,
        })),
      ),
    ),
  ]

  readonly searchResults = computed(() => {
    const query = this.searchQuery().trim().toLowerCase()
    if (!query) return []
    return this.searchableIndex.filter(item => item.searchText.toLowerCase().includes(query)).slice(0, 7)
  })

  menuFor(key: MegaMenuKey): MegaMenuData {
    return CATEGORY_MENUS[key]
  }

  toggleMegaMenu(key: MegaMenuKey): void {
    this.accountMenuOpen.set(false)
    this.activeMegaMenu.update(active => active === key ? null : key)
  }

  toggleAccountMenu(): void {
    this.accountMenuOpen.update(open => !open)
    this.activeMegaMenu.set(null)
    this.mobileNavOpen.set(false)
  }

  toggleMobileNavigation(): void {
    this.mobileNavOpen.update(open => !open)
    this.accountMenuOpen.set(false)
    if (!this.mobileNavOpen()) this.activeMegaMenu.set(null)
  }

  closeNavigation(): void {
    this.accountMenuOpen.set(false)
    this.activeMegaMenu.set(null)
    this.mobileNavOpen.set(false)
  }

  @HostListener('document:click', ['$event'])
  closeMenusOnOutsideClick(event: MouseEvent): void {
    if (!(event.target instanceof Element)) return
    if (!event.target.closest('.odop-account-menu-anchor')) this.accountMenuOpen.set(false)
    if (!event.target.closest('.odop-category-nav-inner')) {
      this.activeMegaMenu.set(null)
      this.mobileNavOpen.set(false)
    }
  }

  onSearch(event: Event): void {
    this.searchQuery.set((event.target as HTMLInputElement).value)
  }

  openInfo(title: string, body: string, event: Event): void {
    this.closeNavigation()
    this.dialog?.open({ title, body }, event)
  }
}
