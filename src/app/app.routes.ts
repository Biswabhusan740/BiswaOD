import type { Routes } from '@angular/router'
import { SellerIntroductionComponent } from './features/seller-introduction/seller-introduction.component'
import { SellerRegistrationComponent } from './features/seller-introduction/seller-registration.component'
import { ProductDetailPageComponent } from './features/product-details/product-detail-page.component'
import { ProductListingPageComponent } from './features/product-listing/product-listing-page.component'
import { HomePageComponent } from './features/home/home-page.component'
import { MarketplaceShellComponent } from './layout/marketplace-shell.component'

export const APP_ROUTES: Routes = [
  {
    path: '',
    component: MarketplaceShellComponent,
    children: [
      { path: '', component: HomePageComponent },
      { path: 'shop/home-furnishing', component: ProductListingPageComponent },
      { path: 'shop/:category/:subcategory', component: ProductListingPageComponent },
      { path: 'shop/:category', component: ProductListingPageComponent },
      { path: 'product/:slug', component: ProductDetailPageComponent },
      { path: 'become-a-seller', component: SellerIntroductionComponent },
      { path: 'seller/register', component: SellerRegistrationComponent },
      { path: '**', redirectTo: '' },
    ],
  },
]
