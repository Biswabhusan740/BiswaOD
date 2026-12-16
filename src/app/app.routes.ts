import type { Routes } from '@angular/router'
import { HomePageComponent } from './features/home/home-page.component'
import { MarketplaceShellComponent } from './layout/marketplace-shell.component'

const loadProductListingPage = () =>
  import('./features/product-listing/product-listing-page.component').then(
    (m) => m.ProductListingPageComponent
  )

const loadProductDetailPage = () =>
  import('./features/product-details/product-detail-page.component').then(
    (m) => m.ProductDetailPageComponent
  )

const loadCartPage = () =>
  import('./features/cart/cart-page.component').then((m) => m.CartPageComponent)

const loadCheckoutPage = () =>
  import('./features/checkout/checkout-page.component').then((m) => m.CheckoutPageComponent)

const loadMyOrdersPage = () =>
  import('./features/orders/my-orders.component').then((m) => m.MyOrdersComponent)

export const APP_ROUTES: Routes = [
  // Seller Portal Module 01 — outside the marketplace shell (before wildcard)
  {
    path: 'become-a-seller',
    loadComponent: () =>
      import('./features/seller-portal/seller-acquisition.component').then(
        (m) => m.SellerAcquisitionComponent
      ),
  },
  {
    path: 'seller/storage-shipping',
    loadComponent: () =>
      import('./features/seller-portal/storage-shipping.component').then(
        (m) => m.StorageShippingComponent
      ),
  },
  {
    path: 'seller/track-application',
    loadComponent: () =>
      import('./features/seller-portal/application-tracker/application-tracker.component').then(
        (m) => m.ApplicationTrackerComponent
      ),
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
      { path: 'shop/home-furnishing', loadComponent: loadProductListingPage },
      { path: 'shop/:category/:subcategory', loadComponent: loadProductListingPage },
      { path: 'shop/:category', loadComponent: loadProductListingPage },

      // Primary Navigation routes
      { path: 'men', loadComponent: loadProductListingPage },
      {
        path: 'women/sarees',
        loadComponent: loadProductListingPage,
        data: { category: 'clothing', subcategory: 'handloom-sarees' },
      },
      { path: 'women', loadComponent: loadProductListingPage },
      { path: 'sarees', loadComponent: loadProductListingPage },
      { path: 'handicrafts', loadComponent: loadProductListingPage },
      { path: 'jewellery', loadComponent: loadProductListingPage },
      { path: 'home-living', loadComponent: loadProductListingPage },
      { path: 'accessories', loadComponent: loadProductListingPage },
      { path: 'odisha-specials', loadComponent: loadProductListingPage },
      { path: 'offers', loadComponent: loadProductListingPage },

      // Category routes — /category/:category and /category/:category/:subcategory
      { path: 'category/:category/:subcategory', loadComponent: loadProductListingPage },
      { path: 'category/:category', loadComponent: loadProductListingPage },

      // Products routes (spec-defined /products paths)
      { path: 'products', loadComponent: loadProductListingPage },
      { path: 'products/:category', loadComponent: loadProductListingPage },
      { path: 'products/:category/:subcategory', loadComponent: loadProductListingPage },

      // Product Detail Page
      { path: 'product/:slug', loadComponent: loadProductDetailPage },

      // Buyer commerce routes
      { path: 'cart', loadComponent: loadCartPage },
      { path: 'checkout', loadComponent: loadCheckoutPage },
      { path: 'orders', loadComponent: loadMyOrdersPage },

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
