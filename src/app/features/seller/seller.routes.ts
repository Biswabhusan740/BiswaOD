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
