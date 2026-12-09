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

      // Shop / PLP routes — /shop/:category and /shop/:category/:subcategory
      { path: 'shop/home-furnishing', component: ProductListingPageComponent },
      { path: 'shop/:category/:subcategory', component: ProductListingPageComponent },
      { path: 'shop/:category', component: ProductListingPageComponent },

      // Primary Navigation routes
      { path: 'men', component: ProductListingPageComponent },
      { path: 'women', component: ProductListingPageComponent },
      { path: 'sarees', component: ProductListingPageComponent },
      { path: 'handicrafts', component: ProductListingPageComponent },
      { path: 'jewellery', component: ProductListingPageComponent },
      { path: 'home-living', component: ProductListingPageComponent },
      { path: 'accessories', component: ProductListingPageComponent },
      { path: 'odisha-specials', component: ProductListingPageComponent },
      { path: 'offers', component: ProductListingPageComponent },

      // Category routes — /category/:category and /category/:category/:subcategory
      { path: 'category/:category/:subcategory', component: ProductListingPageComponent },
      { path: 'category/:category', component: ProductListingPageComponent },

      // Products routes (spec-defined /products paths)
      { path: 'products', component: ProductListingPageComponent },
      { path: 'products/:category', component: ProductListingPageComponent },
      { path: 'products/:category/:subcategory', component: ProductListingPageComponent },

      // Product Detail Page
      { path: 'product/:slug', component: ProductDetailPageComponent },

      // Seller
      { path: 'become-a-seller', component: SellerIntroductionComponent },
      { path: 'seller/register', component: SellerRegistrationComponent },

      { path: '**', redirectTo: '' },
    ],
  },
]
