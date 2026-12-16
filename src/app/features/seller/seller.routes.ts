import { Routes } from '@angular/router'
import { SellerAuthLayoutComponent } from './authentication/seller-auth-layout.component'

export const SELLER_ROUTES: Routes = [
  {
    path: 'login',
    loadComponent: () =>
      import('./authentication/seller-login.component').then((m) => m.SellerLoginComponent),
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./authentication/seller-login.component').then((m) => m.SellerLoginComponent),
  },
  {
    path: 'track-application',
    loadComponent: () =>
      import('./authentication/track-application.component').then((m) => m.TrackApplicationComponent),
  },
  {
    path: '',
    loadComponent: () =>
      import('../seller-portal/portal-shell/seller-portal-shell.component').then(
        (m) => m.SellerPortalShellComponent
      ),
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('../seller-portal/dashboard/seller-dashboard.component').then(
            (m) => m.SellerDashboardComponent
          ),
      },
      {
        path: 'products',
        loadComponent: () =>
          import('../seller-portal/products/seller-products.component').then(
            (m) => m.SellerProductsComponent
          ),
      },
      {
        path: 'products/new',
        loadComponent: () =>
          import('../seller-portal/products/seller-product-form.component').then(
            (m) => m.SellerProductFormComponent
          ),
      },
      {
        path: 'products/:id/edit',
        loadComponent: () =>
          import('../seller-portal/products/seller-product-form.component').then(
            (m) => m.SellerProductFormComponent
          ),
      },
      {
        path: 'orders',
        loadComponent: () =>
          import('../seller-portal/orders/seller-orders.component').then(
            (m) => m.SellerOrdersComponent
          ),
      },
      {
        path: 'inventory',
        loadComponent: () =>
          import('../seller-portal/inventory/seller-inventory.component').then(
            (m) => m.SellerInventoryComponent
          ),
      },
      {
        path: 'offers',
        loadComponent: () =>
          import('../seller-portal/offers/seller-offers.component').then(
            (m) => m.SellerOffersComponent
          ),
      },
      {
        path: 'payments',
        loadComponent: () =>
          import('../seller-portal/payments/seller-payments.component').then(
            (m) => m.SellerPaymentsComponent
          ),
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('../seller-portal/profile/seller-profile.component').then(
            (m) => m.SellerProfileComponent
          ),
      },
      {
        path: 'applications',
        loadComponent: () =>
          import('../seller-portal/applications/seller-applications.component').then(
            (m) => m.SellerApplicationsComponent
          ),
      },
      {
        path: 'schemes',
        loadComponent: () =>
          import('../seller-portal/schemes/seller-schemes.component').then(
            (m) => m.SellerSchemesComponent
          ),
      },
      {
        path: 'training',
        loadComponent: () =>
          import('../seller-portal/training/seller-training.component').then(
            (m) => m.SellerTrainingComponent
          ),
      },
      {
        path: 'notifications',
        loadComponent: () =>
          import('../seller-portal/notifications/seller-notifications.component').then(
            (m) => m.SellerNotificationsComponent
          ),
      },
      {
        path: 'support',
        loadComponent: () =>
          import('../seller-portal/support/seller-support.component').then(
            (m) => m.SellerSupportComponent
          ),
      },
      {
        path: 'settings',
        redirectTo: 'profile',
        pathMatch: 'full',
      },
    ],
  },
  {
    path: '',
    component: SellerAuthLayoutComponent,
    children: [
      {
        path: 'verify',
        loadComponent: () =>
          import('./authentication/seller-otp-verify.component').then((m) => m.SellerOtpVerifyComponent),
      },
      {
        path: 'recover',
        loadComponent: () =>
          import('./authentication/seller-recover.component').then((m) => m.SellerRecoverComponent),
      },
      {
        path: 'forgot-password',
        loadComponent: () =>
          import('./authentication/seller-recover.component').then((m) => m.SellerRecoverComponent),
      },
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'register',
      },
    ],
  },
]
