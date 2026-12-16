import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import {
  BarChart3,
  Bell,
  Boxes,
  ChevronDown,
  LayoutDashboard,
  Menu,
  Package,
  Search,
  ShoppingBag,
  Tag,
  Wallet,
  X,
} from 'lucide-angular';
import { LucideAngularModule } from 'lucide-angular';
import { SellerPortalService } from '../services/seller-portal.service';

@Component({
  selector: 'odop-seller-portal-shell',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, LucideAngularModule],
  template: `
    <div class="ps-root">
      <!-- Horizontal Top Navigation -->
      <header class="ps-header">
        <div class="ps-left">
          <button
            type="button"
            class="ps-hamburger"
            (click)="drawerOpen.set(!drawerOpen())"
            aria-label="Open secondary menu"
          >
            <lucide-icon [img]="drawerOpen() ? icons.X : icons.Menu" [size]="20" />
          </button>

          <a routerLink="/seller/dashboard" class="ps-brand">
            <img src="/images/odop-logo.png" alt="ODOP Odisha" class="ps-logo" />
            <span class="ps-sep"></span>
            <span class="ps-portal">Seller Portal</span>
          </a>
        </div>

        <nav class="ps-nav" aria-label="Primary navigation">
          @for (item of navItems; track item.route) {
            <a [routerLink]="item.route" routerLinkActive="active" class="ps-nav-item">
              <lucide-icon [img]="item.icon" [size]="16" />
              <span>{{ item.label }}</span>
            </a>
          }
        </nav>

        <div class="ps-right">
          <div class="ps-lang" role="group" aria-label="Language">
            <button type="button" [class.active]="portal.language() === 'en'" (click)="portal.setLanguage('en')">English</button>
            <button type="button" [class.active]="portal.language() === 'or'" (click)="portal.setLanguage('or')">ଓଡ଼ିଆ</button>
          </div>

          <a routerLink="/seller/notifications" class="ps-bell" aria-label="Notifications">
            <lucide-icon [img]="icons.Bell" [size]="18" />
            @if (portal.unreadNotificationCount() > 0) {
              <span class="ps-dot">{{ portal.unreadNotificationCount() }}</span>
            }
          </a>

          <div class="ps-profile-wrap">
            <button type="button" class="ps-profile-btn" (click)="profileOpen.set(!profileOpen())">
              <img src="/images/seller-hero-artisans.jpg" [alt]="portal.profile().name" class="ps-avatar" />
              <span class="ps-name">{{ portal.profile().name }}</span>
              <lucide-icon [img]="icons.ChevronDown" [size]="14" />
            </button>

            @if (profileOpen()) {
              <div class="ps-dropdown" (click)="profileOpen.set(false)">
                <a routerLink="/seller/profile">My Profile</a>
                <a routerLink="/seller/settings">Account Settings</a>
                <a routerLink="/seller/applications">My Applications</a>
                <a routerLink="/seller/support">Help &amp; Support</a>
                <a routerLink="/become-a-seller" class="ps-exit">Logout</a>
              </div>
            }
          </div>
        </div>
      </header>

      <!-- Secondary Hamburger Drawer -->
      @if (drawerOpen()) {
        <div class="ps-backdrop" (click)="drawerOpen.set(false)"></div>
        <aside class="ps-drawer" (click)="drawerOpen.set(false)">
          <div class="ps-drawer-head">
            <strong>Seller Modules</strong>
            <button type="button" (click)="drawerOpen.set(false)" aria-label="Close menu">
              <lucide-icon [img]="icons.X" [size]="18" />
            </button>
          </div>
          <a routerLink="/seller/schemes">Government Schemes</a>
          <a routerLink="/seller/training">Training &amp; Learning</a>
          <a routerLink="/seller/applications">My Applications</a>
          <a routerLink="/seller/support">Talk to Our Agent</a>
          <a routerLink="/seller/support">Help &amp; Support</a>
        </aside>
      }

      <!-- Global Search Bar -->
      <div class="ps-search-row">
        <div class="ps-search">
          <lucide-icon [img]="icons.Search" [size]="17" />
          <input
            type="search"
            placeholder="Search products, orders, payments..."
            [value]="searchQuery()"
            (input)="onSearchInput($event)"
            (keydown.enter)="goToSearch()"
          />
        </div>
      </div>

      <!-- Page Content -->
      <main class="ps-main">
        <router-outlet />
      </main>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      min-height: 100dvh;
      background-color: #F7E8DC;
      background-image:
        radial-gradient(ellipse at 12% 0%, rgba(255, 255, 255, 0.55), transparent 45%),
        linear-gradient(145deg, #F7E8DC 0%, #FBEFE5 50%, #F7E8DC 100%);
      color: #291815;
      font-family: var(--font-sans, 'Plus Jakarta Sans', system-ui, sans-serif);
    }

    .ps-root {
      min-height: 100dvh;
      display: flex;
      flex-direction: column;
    }

    .ps-header {
      position: sticky;
      top: 0;
      z-index: 40;
      height: 76px;
      padding: 0 28px;
      background: rgba(255, 249, 243, 0.92);
      border-bottom: 1px solid #E7CDB9;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
    }

    .ps-left,
    .ps-right {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .ps-hamburger {
      width: 40px;
      height: 40px;
      border-radius: 12px;
      border: 1px solid #E7CDB9;
      background: #FFF9F3;
      color: #581519;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }

    .ps-brand {
      display: flex;
      align-items: center;
      gap: 10px;
      text-decoration: none;
    }

    .ps-logo {
      height: 36px;
      width: auto;
    }

    .ps-sep {
      width: 1px;
      height: 22px;
      background: #E7CDB9;
    }

    .ps-portal {
      font-size: 13.5px;
      font-weight: 700;
      color: #581519;
      white-space: nowrap;
    }

    .ps-nav {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }

    .ps-nav-item {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      height: 40px;
      padding: 0 14px;
      border-radius: 30px;
      color: #4A352D;
      font-size: 13.5px;
      font-weight: 500;
      text-decoration: none;
      white-space: nowrap;
      transition: background 0.18s ease, color 0.18s ease;
    }

    .ps-nav-item:hover {
      color: #581519;
      background: rgba(239, 219, 203, 0.45);
    }

    .ps-nav-item.active {
      background: linear-gradient(180deg, #A43238 0%, #792622 48%, #581519 100%);
      color: #FFF9F3;
      font-weight: 600;
      box-shadow:
        inset 0 1px 2px rgba(255, 255, 255, 0.24),
        0 4px 8px rgba(88, 21, 25, 0.18);
    }

    .ps-lang {
      display: inline-flex;
      padding: 3px;
      border-radius: 999px;
      background: #FAEEE3;
      border: 1px solid #E7CDB9;
    }

    .ps-lang button {
      border: 0;
      background: transparent;
      padding: 4px 10px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 600;
      color: #72564C;
      cursor: pointer;
    }

    .ps-lang button.active {
      background: #581519;
      color: #FFF9F3;
    }

    .ps-bell {
      position: relative;
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: #FFF9F3;
      border: 1px solid #E7CDB9;
      color: #581519;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      text-decoration: none;
    }

    .ps-dot {
      position: absolute;
      top: -2px;
      right: -2px;
      min-width: 17px;
      height: 17px;
      padding: 0 4px;
      border-radius: 999px;
      background: #A43238;
      color: #fff;
      font-size: 10px;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .ps-profile-wrap {
      position: relative;
    }

    .ps-profile-btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 3px 10px 3px 3px;
      border-radius: 999px;
      background: #FFF9F3;
      border: 1px solid #E7CDB9;
      color: #291815;
      cursor: pointer;
    }

    .ps-avatar {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      object-fit: cover;
    }

    .ps-name {
      font-size: 13px;
      font-weight: 600;
      white-space: nowrap;
    }

    .ps-dropdown {
      position: absolute;
      top: calc(100% + 8px);
      right: 0;
      min-width: 200px;
      background: #FFF9F3;
      border: 1px solid #E7CDB9;
      border-radius: 18px;
      padding: 8px;
      display: flex;
      flex-direction: column;
      gap: 2px;
      box-shadow: 0 14px 32px rgba(53, 11, 14, 0.14);
      z-index: 60;
    }

    .ps-dropdown a {
      padding: 8px 12px;
      border-radius: 10px;
      color: #291815;
      font-size: 13px;
      text-decoration: none;
    }

    .ps-dropdown a:hover {
      background: #FAEEE3;
    }

    .ps-exit {
      color: #A43238 !important;
      border-top: 1px solid #E7CDB9;
      margin-top: 4px;
    }

    .ps-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(53, 11, 14, 0.35);
      z-index: 50;
    }

    .ps-drawer {
      position: fixed;
      top: 0;
      left: 0;
      bottom: 0;
      width: 260px;
      background: #FFF9F3;
      border-right: 1px solid #E7CDB9;
      padding: 20px 16px;
      display: flex;
      flex-direction: column;
      gap: 6px;
      z-index: 55;
    }

    .ps-drawer-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-bottom: 12px;
      margin-bottom: 6px;
      border-bottom: 1px solid #E7CDB9;
      color: #581519;
    }

    .ps-drawer-head button {
      border: 0;
      background: transparent;
      color: #581519;
      cursor: pointer;
    }

    .ps-drawer a {
      padding: 10px 12px;
      border-radius: 12px;
      color: #291815;
      text-decoration: none;
      font-size: 14px;
      font-weight: 500;
    }

    .ps-drawer a:hover {
      background: #FAEEE3;
    }

    .ps-search-row {
      max-width: 1440px;
      width: 100%;
      margin: 18px auto 0;
      padding: 0 28px;
      box-sizing: border-box;
    }

    .ps-search {
      width: 48%;
      min-width: 280px;
      height: 46px;
      padding: 0 18px;
      border-radius: 28px;
      background: #F3E2D4;
      border: 1px solid rgba(255, 255, 255, 0.78);
      box-shadow:
        inset 3px 3px 7px rgba(104, 55, 34, 0.10),
        inset -3px -3px 7px rgba(255, 255, 255, 0.75);
      display: flex;
      align-items: center;
      gap: 10px;
      color: #72564C;
    }

    .ps-search input {
      border: 0;
      background: transparent;
      width: 100%;
      font-size: 14px;
      color: #291815;
      outline: none;
    }

    .ps-main {
      max-width: 1440px;
      width: 100%;
      margin: 0 auto;
      padding: 18px 28px 48px;
      box-sizing: border-box;
    }

    @media (max-width: 1240px) {
      .ps-nav {
        display: none;
      }
    }

    @media (max-width: 768px) {
      .ps-header,
      .ps-search-row,
      .ps-main {
        padding-inline: 16px;
      }

      .ps-search {
        width: 100%;
      }

      .ps-name,
      .ps-sep,
      .ps-portal {
        display: none;
      }
    }
  `],
})
export class SellerPortalShellComponent {
  readonly portal = inject(SellerPortalService);
  private readonly router = inject(Router);

  readonly drawerOpen = signal(false);
  readonly profileOpen = signal(false);
  readonly searchQuery = signal('');

  readonly icons = {
    Menu,
    X,
    Search,
    Bell,
    ChevronDown,
  };

  readonly navItems = [
    { label: 'Dashboard', route: '/seller/dashboard', icon: LayoutDashboard },
    { label: 'My Products', route: '/seller/products', icon: Package },
    { label: 'Orders', route: '/seller/orders', icon: ShoppingBag },
    { label: 'Inventory', route: '/seller/inventory', icon: Boxes },
    { label: 'Payments', route: '/seller/payments', icon: Wallet },
    { label: 'Analytics', route: '/seller/payments', icon: BarChart3 },
    { label: 'Offers & Collections', route: '/seller/offers', icon: Tag },
  ];

  onSearchInput(event: Event): void {
    this.searchQuery.set((event.target as HTMLInputElement).value);
  }

  goToSearch(): void {
    const q = this.searchQuery().trim();
    if (!q) return;
    this.router.navigate(['/seller/products'], { queryParams: { q } });
  }
}
