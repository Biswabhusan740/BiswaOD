import { ChangeDetectionStrategy, Component, HostListener, signal } from '@angular/core'
import { RouterLink } from '@angular/router'
import { ChevronDown, Menu, X, LucideAngularModule } from 'lucide-angular'

interface SellerNavDropdown {
  id: string
  label: string
  items: { label: string; fragment: string; route?: string }[]
}

const SELLER_NAV_MENUS: SellerNavDropdown[] = [
  {
    id: 'sell-online',
    label: 'Sell Online',
    items: [
      { label: 'Create Account', fragment: 'how-to-sell', route: '/seller/register' },
      { label: 'List Products', fragment: 'how-to-sell' },
      { label: 'Storage & Shipping', fragment: 'how-to-sell', route: '/seller/storage-shipping' },
      { label: 'Receive Payments', fragment: 'how-to-sell' },
      { label: 'Grow Faster', fragment: 'why-odop' },
      { label: 'Help & Support', fragment: 'faq' },
    ],
  },
  {
    id: 'fees',
    label: 'Fees and Commission',
    items: [
      { label: 'Payment Cycle', fragment: 'why-odop' },
      { label: 'Fee Type', fragment: 'faq' },
      { label: 'Calculate Gross Margin', fragment: 'how-to-sell' },
    ],
  },
  {
    id: 'grow',
    label: 'Grow',
    items: [
      { label: 'ODOP Assured Badge', fragment: 'eligibility' },
      { label: 'Insights & Tools', fragment: 'how-to-sell' },
      { label: 'Shopping Festivals', fragment: 'why-odop' },
      { label: 'Service Partners', fragment: 'training' },
      { label: 'Assisted Onboarding', fragment: 'training' },
    ],
  },
  {
    id: 'learn',
    label: 'Learn',
    items: [
      { label: 'FAQs', fragment: 'faq' },
      { label: 'Seller Success Stories', fragment: 'eligibility' },
      { label: 'Training & Resources', fragment: 'documents' },
    ],
  },
]

@Component({
  selector: 'odop-seller-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, LucideAngularModule],
  template: `
    <header class="sp-header" [class.sp-header--scrolled]="scrolled()">
      <div class="sp-header-inner">
        <div class="sp-brand-group">
          <a class="sp-brand" routerLink="/" aria-label="Back to ODOP Marketplace">
            <img src="/images/odop-logo.png" alt="ODOP Odisha" class="sp-brand-logo" width="120" height="55" />
          </a>
          <span class="sp-brand-divider" aria-hidden="true"></span>
          <span class="sp-brand-label">Seller Portal</span>
        </div>

        <nav class="sp-nav" aria-label="Seller portal navigation" (mouseleave)="openMenu.set(null)">
          @for (menu of navMenus; track menu.id) {
            <div class="sp-nav-dropdown-wrap">
              <button
                type="button"
                class="sp-nav-trigger"
                [class.is-open]="openMenu() === menu.id"
                [attr.aria-expanded]="openMenu() === menu.id"
                (mouseenter)="openMenu.set(menu.id)"
                (click)="toggleMenu(menu.id)"
              >
                <span>{{ menu.label }}</span>
                <lucide-icon [img]="ChevronDown" [size]="15" [strokeWidth]="1.75" aria-hidden="true" />
              </button>

              @if (openMenu() === menu.id) {
                <div class="sp-nav-dropdown" role="menu">
                  @for (item of menu.items; track item.label) {
                    <a
                      role="menuitem"
                      class="sp-nav-dropdown-item"
                      [routerLink]="item.route || '/become-a-seller'"
                      [fragment]="item.route ? undefined : item.fragment"
                      (click)="openMenu.set(null)"
                    >
                      {{ item.label }}
                    </a>
                  }
                </div>
              }
            </div>
          }
        </nav>

        <div class="sp-header-actions">
          <a class="sp-login-btn" routerLink="/seller/register">Seller Login</a>
          <a class="sp-start-btn" routerLink="/seller/register">Start Selling</a>
        </div>

        <button
          type="button"
          class="sp-mobile-toggle"
          [attr.aria-expanded]="mobileOpen()"
          aria-controls="sp-mobile-nav"
          aria-label="Open seller navigation menu"
          (click)="mobileOpen.set(!mobileOpen())"
        >
          <lucide-icon [img]="mobileOpen() ? X : Menu" [size]="22" [strokeWidth]="1.75" aria-hidden="true" />
        </button>
      </div>

      @if (mobileOpen()) {
        <nav class="sp-mobile-nav" id="sp-mobile-nav" aria-label="Mobile seller navigation">
          <a class="sp-mobile-link" routerLink="/become-a-seller" fragment="why-odop" (click)="mobileOpen.set(false)">Sell Online</a>
          <a class="sp-mobile-link" routerLink="/become-a-seller" fragment="how-to-sell" (click)="mobileOpen.set(false)">Fees &amp; Settlements</a>
          <a class="sp-mobile-link" routerLink="/become-a-seller" fragment="eligibility" (click)="mobileOpen.set(false)">Grow</a>
          <a class="sp-mobile-link" routerLink="/become-a-seller" fragment="faq" (click)="mobileOpen.set(false)">Learn</a>
          <div class="sp-mobile-actions">
            <a class="sp-login-btn sp-login-btn--full" routerLink="/seller/register" (click)="mobileOpen.set(false)">Seller Login</a>
            <a class="sp-start-btn sp-start-btn--full" routerLink="/seller/register" (click)="mobileOpen.set(false)">Start Selling</a>
            <a class="sp-mobile-back" routerLink="/" (click)="mobileOpen.set(false)">← Back to Marketplace</a>
          </div>
        </nav>
      }
    </header>
  `,
})
export class SellerHeaderComponent {
  readonly mobileOpen = signal(false)
  readonly openMenu = signal<string | null>(null)
  readonly scrolled = signal(false)
  readonly ChevronDown = ChevronDown
  readonly Menu = Menu
  readonly X = X
  readonly navMenus = SELLER_NAV_MENUS

  @HostListener('window:scroll')
  onScroll() {
    this.scrolled.set(window.scrollY > 20)
  }

  toggleMenu(id: string): void {
    this.openMenu.set(this.openMenu() === id ? null : id)
  }
}
