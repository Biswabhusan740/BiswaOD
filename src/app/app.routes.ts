import type { Routes } from '@angular/router'
import { SellerAcquisitionComponent } from './features/seller-portal/seller-acquisition.component'
import { ApplicationTrackerComponent } from './features/seller-portal/application-tracker/application-tracker.component'
import { StorageShippingComponent } from './features/seller-portal/storage-shipping.component'
import { ProductDetailPageComponent } from './features/product-details/product-detail-page.component'
import { ProductListingPageComponent } from './features/product-listing/product-listing-page.component'
import { HomePageComponent } from './features/home/home-page.component'
import { MarketplaceShellComponent } from './layout/marketplace-shell.component'

export const APP_ROUTES: Routes = [
  // Seller Portal Module 01 — outside the marketplace shell (before wildcard)
  {
    path: 'become-a-seller',
    component: SellerAcquisitionComponent,
  },
  {
    path: 'seller/storage-shipping',
    component: StorageShippingComponent,
  },
  {
    path: 'seller/track-application',
    component: ApplicationTrackerComponent,
  },
  {
    path: 'seller',
    loadChildren: () => import('./features/seller/seller.routes').then((m) => m.SELLER_ROUTES),
  },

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

      // Stakeholder Directory
      {
        path: 'directory',
        loadComponent: () =>
          import('./features/directory/stakeholder-directory.component').then(
            (m) => m.StakeholderDirectoryComponent
          ),
      },
      {
        path: 'directory/:id',
        loadComponent: () =>
          import('./features/directory/stakeholder-profile.component').then(
            (m) => m.StakeholderProfileComponent
          ),
      },

      { path: '**', redirectTo: '' },
    ],
  },
]
