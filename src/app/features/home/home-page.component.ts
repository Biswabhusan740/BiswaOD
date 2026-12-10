import { ChangeDetectionStrategy, Component } from '@angular/core'
import { BEST_SELLER_PRODUCTS, NEW_ARRIVAL_PRODUCTS } from '../../core/data/home.data'
import { HeroCarouselComponent } from '../hero-carousel/hero-carousel.component'
import { ArtisanSpotlightComponent } from './sections/artisan-spotlight/artisan-spotlight.component'
import { ExclusiveOffersComponent } from './sections/exclusive-offers/exclusive-offers.component'
import { FeaturedCollectionsComponent } from './sections/featured-collections/featured-collections.component'
import { FeaturedSellersComponent } from './sections/featured-sellers/featured-sellers.component'
import { FestivalCollectionsComponent } from './sections/festival-collections/festival-collections.component'
import { DistrictSpecialitiesComponent } from './sections/district-specialities/district-specialities.component'
import { GiHeritageCollectionComponent } from './sections/gi-heritage-collection/gi-heritage-collection.component'
import { HandicraftShowcaseComponent } from './sections/handicraft-showcase/handicraft-showcase.component'
import { HeritageStoriesComponent } from './sections/heritage-stories/heritage-stories.component'
import { ProductShowcaseComponent } from './sections/product-showcase/product-showcase.component'
import { RecentlyViewedComponent } from './sections/recently-viewed/recently-viewed.component'
import { RecommendedProductsComponent } from './sections/recommended-products/recommended-products.component'
import { SambalpuriEditorialComponent } from './sections/sambalpuri-editorial/sambalpuri-editorial.component'
import { SellerCtaComponent } from './sections/seller-cta/seller-cta.component'
import { ShopByBudgetComponent } from './sections/shop-by-budget/shop-by-budget.component'
import { TestimonialsComponent } from './sections/testimonials/testimonials.component'
import { TrustStripComponent } from './sections/trust-strip/trust-strip.component'
import { VisualCategoryNavigationComponent } from './sections/visual-category-navigation/visual-category-navigation.component'
import template from './home-page.component.html?raw'

@Component({
  selector: 'odop-home-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ArtisanSpotlightComponent,
    ExclusiveOffersComponent,
    FeaturedCollectionsComponent,
    FeaturedSellersComponent,
    FestivalCollectionsComponent,
    DistrictSpecialitiesComponent,
    GiHeritageCollectionComponent,
    HandicraftShowcaseComponent,
    HeritageStoriesComponent,
    HeroCarouselComponent,
    ProductShowcaseComponent,
    RecentlyViewedComponent,
    RecommendedProductsComponent,
    SambalpuriEditorialComponent,
    SellerCtaComponent,
    ShopByBudgetComponent,
    TestimonialsComponent,
    TrustStripComponent,
    VisualCategoryNavigationComponent,
  ],
  template,
})
export class HomePageComponent {
  readonly bestSellers = BEST_SELLER_PRODUCTS
  readonly newArrivals = NEW_ARRIVAL_PRODUCTS
}
