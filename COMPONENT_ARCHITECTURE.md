# ODOP Angular — Component Architecture

> Angular 20 · Standalone Components · Zoneless Change Detection · GSAP Parallax · Lucide Icons

---

## Project Structure

```
src/
├── index.css                        # Google Fonts imports + Tailwind base
├── main.ts                          # Bootstrap (zoneless, en-IN locale, router)
├── vite-env.d.ts
│
├── styles/
│   ├── _tokens.scss                 # CSS custom properties (colors, type, spacing)
│   ├── site.scss                    # Global base layer + legacy utility classes
│   ├── _home.scss                   # All e-commerce component styles (navbar → footer)
│   ├── footer.scss                  # Footer-specific SCSS
│   └── bandha.svg                   # Ikat bandha texture (hero background)
│
└── app/
    ├── app.component.ts             # Root component (router-outlet only)
    ├── app.routes.ts                # Route definitions
    │
    ├── core/
    │   ├── data/
    │   │   ├── home.data.ts         # Products, collections, festivals, artisans, testimonials
    │   │   ├── taxonomy.data.ts     # Categories, mega-menu structure, visual category list
    │   │   ├── footer.data.ts       # Footer columns, social links, policies
    │   │   └── editorial.data.ts    # (reserved for editorial/story content)
    │   └── models/
    │       ├── home.model.ts        # Product, CollectionItem, FestivalCampaign, Seller…
    │       └── editorial.model.ts   # Photograph, FooterLink, DialogContent, SocialProfile…
    │
    ├── layout/
    │   ├── marketplace-shell.component.ts    # Shell: <navbar> + <router-outlet> + <footer>
    │   └── header/
    │       ├── header.component.ts           # Sticky navbar (utility bar, logo, search, actions)
    │       ├── header.component.html
    │       ├── category-navigation.component.ts   # Category bar + mobile nav toggle
    │       ├── category-navigation.component.html
    │       ├── mega-menu.component.ts        # Mega-menu panel (columns + editorial image)
    │       └── mega-menu.component.html
    │
    ├── features/
    │   ├── hero-carousel/
    │   │   ├── hero-carousel.component.ts    # 5-slide GSAP carousel with parallax
    │   │   ├── hero-carousel.component.html
    │   │   └── hero-carousel.component.scss
    │   │
    │   ├── home/
    │   │   ├── home-page.component.ts        # Home page — composes all 18 sections
    │   │   ├── home-page.component.html
    │   │   └── sections/                     # Each section is its own standalone component
    │   │       ├── trust-strip/              # 3-column trust/value proposition strip
    │   │       ├── visual-category-navigation/   # Icon grid: Sarees, Men, Women, Handicrafts…
    │   │       ├── product-showcase/         # Reusable product grid (Best Sellers / New Arrivals)
    │   │       ├── exclusive-offers/         # 2-card offer banners
    │   │       ├── shop-by-budget/           # Budget tier cards + coupon copy + first-order offer
    │   │       ├── recommended-products/     # Personalised shelf (from recently-viewed categories)
    │   │       ├── featured-collections/     # Bento-grid of curated collections
    │   │       ├── festival-collections/     # Festival campaign cards (Raja, Nuakhai, Rath Yatra…)
    │   │       ├── sambalpuri-editorial/     # Full-width parallax editorial band
    │   │       ├── gi-heritage-collection/   # GI certification two-column split
    │   │       ├── handicraft-showcase/      # Full-width Soul of Odisha exhibition section
    │   │       ├── featured-sellers/         # Seller profile grid
    │   │       ├── heritage-stories/         # Story cards with InfoDialog reader
    │   │       ├── artisan-spotlight/        # Artisan 4-stage weaving journey
    │   │       ├── recently-viewed/          # Conditionally shown recent product shelf
    │   │       └── testimonials/             # Customer review carousel
    │   │           └── seller-cta/           # Become-a-seller CTA banner
    │   │
    │   ├── product-listing/
    │   │   └── product-listing-page.component.ts   # PLP with filters, sort, facets
    │   │
    │   ├── product-details/
    │   │   └── product-detail-page.component.ts    # PDP with specs, add-to-bag
    │   │
    │   ├── seller-introduction/
    │   │   ├── seller-introduction.component.ts    # Become-a-Seller landing page
    │   │   └── seller-registration.component.ts   # Seller registration form
    │   │
    │   └── footer/
    │       ├── footer.component.ts           # Footer (temple, brand, nav columns, newsletter)
    │       └── footer.component.html
    │
    └── shared/
        ├── components/
        │   ├── category-icon/                # <odop-category-icon> — image + label chip
        │   ├── info-dialog/                  # <odop-info-dialog> — native <dialog> modal
        │   ├── photograph/                   # <odop-photo> — responsive picture with fallback
        │   ├── premium-background/           # <odop-premium-background> — silk texture wrapper
        │   ├── product-card/                 # <odop-product-card> — product tile with quick-view
        │   ├── quick-view-modal/             # <odop-quick-view-modal> — product quick-view dialog
        │   └── section-heading/              # <odop-section-heading> — h2 + accent + description
        ├── directives/
        │   └── parallax.directive.ts         # [odopParallax] — GSAP ScrollTrigger parallax
        └── services/
            ├── budget-filter.service.ts      # Singleton: budget filter state across components
            └── recently-viewed.service.ts    # Singleton: in-session recently-viewed product IDs
```

---

## Component Inventory

### Layout (2 components)
| Component | Selector | Description |
|---|---|---|
| `MarketplaceShellComponent` | `odop-marketplace-shell` | Wraps every route: header + router-outlet + footer |
| `NavbarComponent` | `odop-navbar` | Sticky top nav — utility bar, logo, search, account, cart |
| `CategoryNavigationComponent` | `odop-category-navigation` | Department tabs + mobile menu + mega-menu host |
| `MegaMenuComponent` | `odop-mega-menu` | Flyout mega-menu: columns + editorial image panel |
| `FooterComponent` | `odop-footer` | Full heritage footer with accordion, newsletter, social |

### Hero (1 component)
| Component | Selector | Description |
|---|---|---|
| `HeroCarouselComponent` | `odop-hero-carousel` | 5-slide GSAP carousel, parallax, autoplay, touch/swipe |

### Home Sections (17 components)
| Component | Selector | Placement |
|---|---|---|
| `TrustStripComponent` | `odop-trust-strip` | Below hero |
| `VisualCategoryNavigationComponent` | `odop-visual-category-navigation` | Category icon row |
| `ProductShowcaseComponent` | `odop-product-showcase` | Best Sellers + New Arrivals (reused) |
| `ExclusiveOffersComponent` | `odop-exclusive-offers` | Sale edit banners |
| `ShopByBudgetComponent` | `odop-shop-by-budget` | Budget tier grid + coupon |
| `RecommendedProductsComponent` | `odop-recommended-products` | Personalised shelf |
| `FeaturedCollectionsComponent` | `odop-featured-collections` | Bento collections grid |
| `FestivalCollectionsComponent` | `odop-festival-collections` | Festival campaign cards |
| `SambalpuriEditorialComponent` | `odop-sambalpuri-editorial` | Full-width editorial band |
| `GiHeritageCollectionComponent` | `odop-gi-heritage-collection` | GI heritage split section |
| `HandicraftShowcaseComponent` | `odop-handicraft-showcase` | Soul of Odisha exhibition |
| `FeaturedSellersComponent` | `odop-featured-sellers` | Artisan/seller profile grid |
| `HeritageStoriesComponent` | `odop-heritage-stories` | Story cards with dialog reader |
| `ArtisanSpotlightComponent` | `odop-artisan-spotlight` | 4-stage weaving journey |
| `RecentlyViewedComponent` | `odop-recently-viewed` | In-session recently viewed shelf |
| `TestimonialsComponent` | `odop-testimonials` | Customer review carousel |
| `SellerCtaComponent` | `odop-seller-cta` | Become-a-Seller CTA |

### Pages (4 route-level components)
| Component | Route | Description |
|---|---|---|
| `HomePageComponent` | `/` | Composes all 18 home sections |
| `ProductListingPageComponent` | `/shop/:category` | PLP with filters, sort, facets |
| `ProductDetailPageComponent` | `/product/:slug` | PDP with specs, add-to-bag |
| `SellerIntroductionComponent` | `/become-a-seller` | Seller landing page |
| `SellerRegistrationComponent` | `/seller/register` | Seller onboarding form |

### Shared Components (7)
| Component | Selector | Reused By |
|---|---|---|
| `SectionHeadingComponent` | `odop-section-heading` | All section components |
| `ProductCardComponent` | `odop-product-card` | ProductShowcase, PLP, RecentlyViewed, Recommended |
| `QuickViewModalComponent` | `odop-quick-view-modal` | ProductShowcase, PLP |
| `InfoDialogComponent` | `odop-info-dialog` | Navbar, Footer, HeritageStories |
| `PremiumBackgroundComponent` | `odop-premium-background` | FeaturedCollections, ShopByBudget |
| `CategoryIconComponent` | `odop-category-icon` | VisualCategoryNavigation |
| `PhotographComponent` | `odop-photo` | (available for future use) |

### Shared Directives & Services
| Item | Usage |
|---|---|
| `ParallaxDirective` (`[odopParallax]`) | 10+ section components for scroll parallax |
| `BudgetFilterService` | ShopByBudget ↔ ProductShowcase (new arrivals) cross-filter |
| `RecentlyViewedService` | ProductDetail records → RecentlyViewed + Recommended read |

---

## Design Tokens (src/styles/_tokens.scss)
```css
--paper: #f6efe2        /* Warm Ivory — page background */
--paper-deep: #ece1cf   /* Deeper ivory — section alternates */
--ink: #30241e          /* Deep Charcoal — body text */
--muted: #625147        /* Warm brown — secondary text */
--maroon-deep: #4c211e  /* Heritage Maroon Dark */
--maroon: #762d29       /* Heritage Maroon — primary brand */
--gold: #e9c597         /* Antique Gold — accents */
--hero-text: #f8ebd8    /* Hero/footer text */
--line: #d9c5af         /* Border/divider color */
--serif: 'Cormorant Garamond', Georgia, serif
--sans: 'Inter', system-ui, sans-serif
--gutter: clamp(20px, 6.6vw, 105px)
--page: 1440px
--section: clamp(62px, 7vw, 108px)
```

---

## Removed Dead Code

### Dead source files (removed)
- `src/app/features/hero-carousel/components/` — 3 unused sub-components (hero-content, hero-image-layers, hero-slide) that were replaced by the inline carousel implementation
- `src/app/features/hero-carousel/hero-slides.data.ts` — alternate slide data model, not imported
- `src/app/features/hero-carousel/hero-slide.model.ts` — model for the alternate data, not imported
- `src/app/features/hero-carousel/hero-carousel.component.spec.ts` — empty test stub

### Unused images removed (19 files)
| Removed | Reason |
|---|---|
| `footer/corner.webp` | No reference in source |
| `footer/draped-ikat.webp` | No reference in source |
| `footer/footer-bg.webp` | No reference in source |
| `footer/jagannath-temple.png` | Duplicate — `jagannath-temple-footer.png` is used |
| `footer/jagannath-temple.webp` | Duplicate — `jagannath-temple-footer.png` is used |
| `footer/temple.webp` | No reference in source |
| `footer/wordmark.webp` | Logo served from `odop-logo.svg` |
| `heritage/odisha-exhibition.png` | No reference in source |
| `heritage/odisha-exhibition.webp` | No reference in source |
| `hero/artisan-portrait.webp` | Only in removed hero-slides.data.ts |
| `hero/craft-products.webp` | Only in removed hero-slides.data.ts |
| `hero/heritage-ikat.webp` | Only in removed hero-slides.data.ts |
| `hero/hero-background.webp` | Only in removed hero-slides.data.ts |
| `hero/saree-campaign.webp` | Only in removed hero-slides.data.ts |
| `jagannath-temple-cutout.webp` | No reference in source |
| `jagannath-temple.webp` | No reference in source |
| `artisan-section-background-4k.webp` | No reference in source |

### Fixed: TrustStrip wired up
- `TrustStripComponent` existed in `sections/trust-strip/` but was never imported or used in `HomePageComponent`. Now properly wired: appears between hero carousel and visual category navigation.

---

## How to Run

```bash
# Install dependencies
pnpm install   # or npm install

# Start dev server
pnpm dev       # http://localhost:5173

# Production build
pnpm build
```

## Angular Version
- Angular 20 (standalone, zoneless)
- Vite 8 build toolchain
- GSAP 3.15 (ScrollTrigger parallax + hero animations)
- Lucide Angular icons
- Tailwind CSS v4 (utility base only)
- SASS for component styles
