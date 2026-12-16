import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core'
import { RouterLink } from '@angular/router'
import {
  ArrowRight, BadgeCheck, BarChart3, BookOpen, Check, ChevronDown,
  Download, FileCheck, FileText, FolderCheck, Globe, MapPin,
  PackageCheck, Phone, Play, Receipt, ShieldCheck, Store, Truck,
  Users, Video, Wallet, LucideAngularModule,
} from 'lucide-angular'
import { SellerHeaderComponent } from './seller-header/seller-header.component'
import { SellerMarketplaceComponent } from './components/seller-marketplace/seller-marketplace.component'
import { FooterComponent } from '../footer/footer.component'
import { SellerAuthService } from '../seller/authentication/seller-auth.service'

interface JourneyStage {
  id: string
  num: string
  nav: string
  title: string
  description: string
  image: string
  imageAlt: string
  steps: string[]
  cta: string
  ctaHref: string
}

interface EligibilityCategory {
  id: string
  label: string
  summary: string
  requirements: string
  image: string
  imageAlt: string
}

const BENEFITS = [
  {
    title: 'Wider Market Reach',
    desc: 'Take your craftsmanship beyond your local market and reach customers across India.',
    image: '/images/seller-advantage/wider-market-reach.webp',
    alt: 'Odisha artisan preparing finished handloom products for customers',
    objectPosition: 'right center',
  },
  {
    title: 'Verified Seller Identity',
    desc: 'Build customer confidence through verified seller profiles.',
    image: '/images/seller-advantage/verified-seller-identity.webp',
    alt: 'Artisan receiving assistance with seller document verification',
    objectPosition: 'right center',
  },
  {
    title: 'Digital Product Catalogue',
    desc: 'Showcase your products, craftsmanship and your story.',
    image: '/images/seller-advantage/digital-product-catalogue.webp',
    alt: 'Artisan photographing a handcrafted product for a digital catalogue',
    objectPosition: 'right center',
  },
  {
    title: 'Integrated Logistics',
    desc: 'Manage pickups, shipments and order tracking.',
    image: '/images/seller-advantage/integrated-logistics.webp',
    alt: 'Delivery partner collecting packaged products from an Odisha seller',
    objectPosition: 'right center',
  },
  {
    title: 'Transparent Settlements',
    desc: 'Understand your earnings, deductions and settlement status.',
    image: '/images/seller-advantage/transparent-settlements.webp',
    alt: 'Seller reviewing payment information on a smartphone',
    objectPosition: 'right center',
  },
  {
    title: 'Dedicated Seller Support',
    desc: 'Get seller guidance in Odia and English.',
    image: '/images/seller-advantage/dedicated-seller-support.webp',
    alt: 'Support executive wearing an Odisha handloom saree assisting a seller',
    objectPosition: 'right center',
  },
]

const ELIGIBILITY_CATEGORIES: EligibilityCategory[] = [
  {
    id: 'weaver',
    label: 'Individual Weaver',
    summary: 'Independent handloom weavers crafting traditional Odisha sarees, fabrics and textiles.',
    requirements: 'Valid Weaver ID or applicable handloom registration, Aadhaar consent-based verification, and bank account details.',
    image: '/images/weaver.webp',
    imageAlt: 'Odisha handloom weaver operating a traditional pit loom',
  },
  {
    id: 'artisan',
    label: 'Individual Artisan',
    summary: 'Skilled craftspeople working in Pattachitra, Dhokra, terracotta, palm leaf, stone or wood.',
    requirements: 'Artisan certificate where applicable, identity verification, and craft origin details.',
    image: '/images/seller-advantage/digital-product-catalogue.webp',
    imageAlt: 'Odisha artisan crafting traditional handloom and heritage work',
  },
  {
    id: 'shg',
    label: 'Self-Help Group',
    summary: 'Women-led and community Self-Help Groups producing handloom and handicraft goods.',
    requirements: 'SHG registration details, authorised signatory verification, and group bank account.',
    image: '/images/artisan-stage-weaving.webp',
    imageAlt: 'Community weavers working together in Odisha',
  },
  {
    id: 'cooperative',
    label: 'Cooperative Society',
    summary: 'Registered primary weaver and artisan cooperative societies across Odisha.',
    requirements: 'Cooperative society registration, authorised representative KYC, and settlement account.',
    image: '/images/loom-hero.webp',
    imageAlt: 'Traditional handloom cooperative workshop in Odisha',
  },
  {
    id: 'producer',
    label: 'Producer Group',
    summary: 'Collective producer groups and craft clusters bringing together regional makers.',
    requirements: 'Producer group registration, craft cluster details, and applicable tax or bank records.',
    image: '/images/weaver.webp',
    imageAlt: 'Collective artisan production environment in Odisha',
  },
  {
    id: 'msme',
    label: 'MSME',
    summary: 'Micro, small and medium enterprises manufacturing authentic Odisha craft products.',
    requirements: 'Udyam or MSME registration, PAN, GSTIN where applicable, and business bank account.',
    image: '/images/artisan-stage-weaving.webp',
    imageAlt: 'Odisha textile and handicraft enterprise',
  },
  {
    id: 'other',
    label: 'Other Eligible Entity',
    summary: 'Other organisations and craft entities eligible under approved ODOP seller policy.',
    requirements: 'Supporting entity documentation subject to departmental verification and policy guidelines.',
    image: '/images/seller-advantage/digital-product-catalogue.webp',
    imageAlt: 'Authentic Odisha craftsperson',
  },
]

const JOURNEY_STAGES: JourneyStage[] = [
  {
    id: 'registration',
    num: '01',
    nav: '01 — Register & Get Verified',
    title: 'Create and verify your seller account',
    description: 'Register with your mobile number and email address, select your seller category, and submit applicable identity, craft and banking details for KYC review.',
    image: '/images/seller-advantage/digital-product-catalogue.webp',
    imageAlt: 'Artisan completing seller registration and verification',
    steps: [
      'Verify your mobile number and email through OTP',
      'Select your seller category and enter personal or business details',
      'Provide district, block, cluster and craft technique information',
      'Upload applicable supporting documents and accept the seller agreement',
      'Track KYC verification status until account activation',
    ],
    cta: 'Start Registration',
    ctaHref: '/seller/register',
  },
  {
    id: 'listing',
    num: '02',
    nav: '02 — List Your Products',
    title: 'Build your digital product catalogue',
    description: 'Create single or bulk listings with clear photographs, pricing, inventory, English and Odia descriptions, and GI certification details where applicable.',
    image: '/images/weaver.webp',
    imageAlt: 'Handloom sarees and textiles prepared for product cataloguing',
    steps: [
      'Add product photographs, variants, SKU, price and available stock',
      'Include English and Odia descriptions and artisan story details',
      'Attach GI and authenticity information where applicable',
      'Submit listings for catalogue approval review before going live',
    ],
    cta: 'View Listing Guidelines',
    ctaHref: '/seller/register',
  },
  {
    id: 'orders',
    num: '03',
    nav: '03 — Manage Customer Orders',
    title: 'Receive and confirm customer orders',
    description: 'Get notified immediately when a customer places an order. Confirm stock availability, accept orders and manage processing from your seller dashboard.',
    image: '/images/loom-hero.webp',
    imageAlt: 'Artisan entrepreneur reviewing incoming customer orders',
    steps: [
      'Receive real-time order notifications via SMS and dashboard',
      'Confirm inventory availability and accept the order',
      'Track order processing status through to dispatch',
    ],
    cta: 'Explore Order Management',
    ctaHref: '/seller/register',
  },
  {
    id: 'shipping',
    num: '04',
    nav: '04 — Pack & Ship',
    title: 'Generate labels and schedule pickup',
    description: 'Prepare packages with system-generated invoices, packing slips and AWB numbers. Schedule pickups and track shipments until delivery confirmation.',
    image: '/images/artisan-stage-weaving.webp',
    imageAlt: 'Handwoven textile prepared for careful packing and dispatch',
    steps: [
      'Generate invoice, packing slip and shipping label with AWB number',
      'Schedule pickup with the assigned logistics partner',
      'Track shipment progress and delivery confirmation in real time',
    ],
    cta: 'Understand Logistics',
    ctaHref: '/seller/register',
  },
  {
    id: 'earnings',
    num: '05',
    nav: '05 — Receive Your Earnings',
    title: 'Transparent earnings and settlements',
    description: 'View order-wise earnings with clear breakdowns of applicable platform charges, shipping, taxes and refund adjustments before payout to your bank or UPI.',
    image: '/images/seller-advantage/digital-product-catalogue.webp',
    imageAlt: 'Seller reviewing transparent earnings and settlement records',
    steps: [
      'Review order-wise earnings and applicable deductions',
      'Track settlement approval and payout status',
      'Receive settlements directly to your registered bank account or supported UPI',
    ],
    cta: 'View Settlement Policy',
    ctaHref: '/seller/register',
  },
  {
    id: 'returns',
    num: '06',
    nav: '06 — Manage Returns',
    title: 'Structured returns and refund handling',
    description: 'Handle return requests transparently with reverse pickup, product inspection, replacement or refund processing, and clear settlement adjustments.',
    image: '/images/weaver.webp',
    imageAlt: 'Artisan inspecting a handloom textile product',
    steps: [
      'Review return eligibility and customer return requests',
      'Coordinate reverse pickup and inspect returned items',
      'Process replacements or refunds with transparent settlement adjustments',
    ],
    cta: 'View Return Policy',
    ctaHref: '/seller/register',
  },
  {
    id: 'growth',
    num: '07',
    nav: '07 — Grow Your Business',
    title: 'Insights and heritage showcase opportunities',
    description: 'Monitor sales reports, product performance, inventory and customer ratings. Participate in curated festival collections and approved ecosystem channels.',
    image: '/images/loom-hero.webp',
    imageAlt: 'Odisha craft collection ready for wider marketplace discovery',
    steps: [
      'Track sales reports, product performance and fulfilment metrics',
      'Participate in curated festival and GI heritage collections',
      'Expand reach through approved marketplace and ONDC integrations',
    ],
    cta: 'Explore Growth Tools',
    ctaHref: '/seller/register',
  },
  {
    id: 'training',
    num: '08',
    nav: '08 — Training & Support',
    title: 'Onboarding guidance and seller support',
    description: 'Access your onboarding checklist, digital selling guides in Odia and English, assisted registration support, and dedicated seller issue resolution.',
    image: '/images/artisan-stage-weaving.webp',
    imageAlt: 'Odisha artisans participating in digital commerce training',
    steps: [
      'Follow the guided seller onboarding checklist and training modules',
      'Request assisted registration through authorised field officials',
      'Reach seller support for operational or account assistance',
    ],
    cta: 'Explore Support',
    ctaHref: '/seller/register',
  },
]

const DOCUMENT_GROUPS = [
  {
    title: 'Identity & Business',
    items: [
      'Mobile number and email address',
      'Personal or business information',
      'Consent-based Aadhaar verification',
      'PAN and GSTIN where applicable',
    ],
  },
  {
    title: 'Craft & Authenticity',
    items: [
      'Weaver ID or artisan certificate where applicable',
      'Handloom or handicraft registration',
      'Craft and weaving technique details',
      'GI product information where applicable',
    ],
  },
  {
    title: 'Location',
    items: [
      'District and block',
      'Craft cluster and village',
      'Workshop or manufacturing location',
    ],
  },
  {
    title: 'Payment & Supporting Documents',
    items: [
      'Bank account details for settlements',
      'Supported UPI details',
      'Profile and business photographs',
      'Category-specific supporting documents',
    ],
  },
]

const SELL_CATEGORIES = [
  { name: 'Sambalpuri Sarees', route: '/sarees', query: { type: 'sambalpuri' }, image: '/images/weaver.webp' },
  { name: 'Bomkai & Berhampuri Patta', route: '/sarees', query: { type: 'bomkai' }, image: '/images/loom-hero.webp' },
  { name: 'Kotpad & Khandua Textiles', route: '/sarees', query: { type: 'kotpad' }, image: '/images/artisan-stage-weaving.webp' },
  { name: 'Pattachitra & Tribal Art', route: '/handicrafts', query: { type: 'pattachitra' }, image: '/images/artisan-stage-creation.webp' },
  { name: 'Dhokra & Metal Crafts', route: '/handicrafts', query: { type: 'dhokra' }, image: '/images/loom-hero.webp' },
  { name: 'Terracotta, Stone & Wood', route: '/handicrafts', query: { type: 'terracotta' }, image: '/images/weaver.webp' },
  { name: 'Jewellery & Silver Filigree', route: '/jewellery', query: {}, image: '/images/artisan-stage-creation.webp' },
  { name: 'Home Furnishings', route: '/home-living', query: {}, image: '/images/artisan-stage-weaving.webp' },
]

const FAQS = [
  {
    q: 'Who can register as a seller on ODOP?',
    a: 'Individual weavers and artisans, self-help groups, cooperative societies, producer groups, MSMEs and other eligible entities engaged in authentic Odisha handloom, handicraft and heritage sectors can apply, subject to verification and departmental policy.',
  },
  {
    q: 'Is GSTIN mandatory for registration?',
    a: 'GSTIN requirements depend on your seller category, turnover and applicable GST regulations. Individual artisans and small weavers below applicable thresholds may register without GSTIN where permitted by policy.',
  },
  {
    q: 'What documents are required to get started?',
    a: 'Documentation varies by seller category and may include Aadhaar consent-based verification, PAN where applicable, bank account details, Weaver ID or Artisan Certificate, GI details where applicable, and supporting business records.',
  },
  {
    q: 'How does KYC and account verification work?',
    a: 'After you submit your registration, your details and documents are reviewed by verification officers. You can track your application status directly from your seller account.',
  },
  {
    q: 'What if I am not comfortable registering online?',
    a: 'ODOP provides an assisted onboarding programme where authorised field officials help eligible artisans and weavers complete registration and verification in Odia or English.',
  },
  {
    q: 'How are platform charges and settlements handled?',
    a: 'Applicable platform charges, logistics deductions and taxes are detailed in the official ODOP seller agreement and displayed transparently in your order-wise settlement statements.',
  },
]

@Component({
  selector: 'odop-seller-acquisition',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, LucideAngularModule, SellerHeaderComponent, SellerMarketplaceComponent, FooterComponent],
  template: `
    <odop-seller-header />

    <main id="sp-main" tabindex="-1" class="sp-page">

      <!-- SECTION 01: SINGLE-CARD EDITORIAL HERO (consistent with landing page carousel) -->
      <div class="sp-hero-wrap">
        <div class="sp-container">
          <section class="sp-hero" aria-labelledby="sp-hero-heading">
            <div class="sp-hero-scenery" aria-hidden="true">
              <img
                src="/images/seller-hero-scenery.webp"
                alt=""
                width="1344"
                height="756"
                decoding="async"
                fetchpriority="low"
              />
            </div>
            <div class="sp-hero-scrim" aria-hidden="true"></div>

            <div class="sp-hero-visual" aria-hidden="true">
              <img
                src="/images/seller-hero-artisans.webp"
                alt="Odisha weavers and artisans showcasing handloom sarees, terracotta, wood carving and bamboo crafts"
                width="1024"
                height="512"
                decoding="async"
                fetchpriority="high"
              />
            </div>

            <div class="sp-hero-grid">
              <div class="sp-hero-copy">
                <h1 id="sp-hero-heading">
                  Your Craft.<br />
                  Your Dreams.<br />
                  <em>We're With You.</em>
                </h1>

                <p class="sp-hero-desc">
                  ODOP is here for you — helping your creativity reach more homes and your dreams grow beyond boundaries.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>

      <!-- SECTION 02: THE ODOP SELLER ADVANTAGE -->
      <section id="why-odop" class="sp-advantage-section" aria-labelledby="sp-advantage-heading">
        <img class="sp-adv-decor sp-adv-decor--chakra" src="/images/district-specialities/heritage-chakra.webp" alt="" aria-hidden="true" loading="lazy" decoding="async" />
        <img class="sp-adv-decor sp-adv-decor--heritage" src="/images/seller-advantage/odisha-heritage-artwork.webp" alt="" aria-hidden="true" loading="lazy" decoding="async" />
        <img class="sp-adv-decor sp-adv-decor--bottom" src="/images/seller-advantage/bottom-heritage-border.svg" alt="" aria-hidden="true" loading="lazy" />

        <div class="sp-container sp-adv-container">
          <div class="sp-adv-header">
            <img class="sp-adv-lotus" src="/images/seller-advantage/lotus.svg" alt="" aria-hidden="true" width="96" height="96" />
            <h2 id="sp-advantage-heading">
              More than a Marketplace.<br />
              <em>A Partner in Your Growth.</em>
            </h2>
            <img class="sp-adv-underline" src="/images/seller-advantage/golden-underline.svg" alt="" aria-hidden="true" />
          </div>

          <div class="sp-adv-grid">
            @for (b of benefits; track b.title) {
              <article class="seller-benefit-card">
                <div class="seller-benefit-card__media" aria-hidden="true">
                  <img
                    [src]="b.image"
                    [alt]="b.alt"
                    [style.object-position]="b.objectPosition"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div class="seller-benefit-card__content">
                  <h3 class="seller-benefit-card__title">{{ b.title }}</h3>
                  <p class="seller-benefit-card__description">{{ b.desc }}</p>
                </div>
              </article>
            }
          </div>
        </div>
      </section>

      <!-- SECTION 05: SELLER REGISTRATION RESOURCE CENTRE -->
      <section id="documents" class="sp-section sp-section--ivory sp-resource-centre" aria-labelledby="sp-docs-heading">
        <div class="sp-container sp-rc-container">
          <h2 id="sp-docs-heading" class="sp-rc-heading">
            Everything You Need to <em>Get Started.</em>
          </h2>

          <div class="sp-rc-grid">
            <!-- Left Column: Seller Registration Video -->
            <div class="sp-rc-video-panel">
              <div class="sp-rc-video-frame" role="region" aria-label="Seller Registration Guide">
                <img
                  class="sp-rc-video-bg"
                  src="/images/artisan-stage-weaving.webp"
                  alt="Odisha artisan preparing for ODOP seller registration"
                  loading="lazy"
                  decoding="async"
                />
                <div class="sp-rc-video-center">
                  <button type="button" class="sp-rc-play-btn" aria-label="Play Seller Registration Guide">
                    <lucide-icon [img]="Play" [size]="28" [strokeWidth]="1.75" aria-hidden="true" />
                  </button>
                </div>
              </div>
              <p class="sp-rc-video-title">
                <lucide-icon [img]="Video" [size]="20" [strokeWidth]="1.75" aria-hidden="true" />
                <span>Seller Registration Guide</span>
              </p>
            </div>

            <!-- Right Column: Document Guidance & Registration -->
            <div class="sp-rc-docs-panel">
              <div class="sp-rc-docs-body">
                <img
                  class="sp-rc-doc-mockup-img"
                  src="/images/odop-checklist-mockup.webp"
                  alt="ODOP Seller Registration Checklist document preview"
                  loading="lazy"
                  decoding="async"
                />

                <div class="sp-rc-doc-info">
                  <p class="sp-rc-doc-lead">
                    Your talent deserves a bigger platform. We’re here to make your journey simpler — from preparing the right documents to understanding registration and GST requirements.
                  </p>

                  <div class="sp-rc-download-row">
                    @if (checklistLang() === 'en') {
                      <a
                        class="sp-rc-download-btn"
                        href="/docs/ODOP_Seller_Registration_Checklist.pdf"
                        download="ODOP_Seller_Registration_Checklist.pdf"
                      >
                        <lucide-icon [img]="Download" [size]="17" [strokeWidth]="1.75" aria-hidden="true" />
                        <span>Download Checklist (PDF)</span>
                      </a>
                    } @else {
                      <button
                        type="button"
                        class="sp-rc-download-btn sp-rc-download-btn--disabled"
                        disabled
                        aria-disabled="true"
                      >
                        <lucide-icon [img]="Download" [size]="17" [strokeWidth]="1.75" aria-hidden="true" />
                        <span>Download Checklist (PDF)</span>
                      </button>
                    }

                    <div class="sp-rc-lang-switch" role="group" aria-label="Checklist PDF language">
                      <button
                        type="button"
                        class="sp-rc-lang-btn"
                        [class.is-active]="checklistLang() === 'en'"
                        [attr.aria-pressed]="checklistLang() === 'en'"
                        (click)="checklistLang.set('en')"
                      >
                        English
                      </button>
                      <button
                        type="button"
                        class="sp-rc-lang-btn"
                        [class.is-active]="checklistLang() === 'or'"
                        [attr.aria-pressed]="checklistLang() === 'or'"
                        (click)="checklistLang.set('or')"
                      >
                        ଓଡ଼ିଆ
                      </button>
                    </div>
                  </div>

                  @if (checklistLang() === 'or') {
                    <p class="sp-rc-lang-note" role="status">
                      Odia checklist PDF is currently being prepared and will be available soon.
                    </p>
                  }
                </div>
              </div>

              <div class="sp-rc-bottom">
                <h3 class="sp-rc-bottom-heading">All Your Documents Ready?</h3>
                <p class="sp-rc-bottom-copy">Take the next step towards growing your business with ODOP.</p>
                <a class="sp-btn-primary sp-rc-register-btn" routerLink="/seller/register">
                  <span>Register as a Seller</span>
                  <lucide-icon class="sp-rc-register-arrow" [img]="ArrowRight" [size]="22" [strokeWidth]="1.75" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 03: SELLER MARKETPLACE ARCH GALLERY -->
      <app-seller-marketplace id="eligibility" />

      <!-- SECTION 08: SELLER DASHBOARD CAPABILITIES -->
      <section class="sp-ws-section" aria-labelledby="sp-dash-heading">
        <div class="sp-ws-container">
          <div class="sp-ws-left">
            <h2 id="sp-dash-heading" class="sp-ws-heading">
              Your Business.<br />
              <em>In Your Hands.</em>
            </h2>
            <p class="sp-ws-lead">
              Everything you need to manage your business, from showcasing your creations to receiving orders and tracking your earnings — all in one simple workspace.
            </p>

            <div class="sp-ws-features">
              <div class="sp-ws-feature">
                <div class="sp-ws-feature-icon" aria-hidden="true">
                  <lucide-icon [img]="Store" [size]="24" [strokeWidth]="1.6" />
                </div>
                <div>
                  <h3>Product &amp; Inventory</h3>
                  <p>Manage your products, variants and available stock.</p>
                </div>
              </div>

              <div class="sp-ws-feature">
                <div class="sp-ws-feature-icon" aria-hidden="true">
                  <lucide-icon [img]="Truck" [size]="24" [strokeWidth]="1.6" />
                </div>
                <div>
                  <h3>Orders &amp; Shipments</h3>
                  <p>Manage customer orders and track deliveries.</p>
                </div>
              </div>

              <div class="sp-ws-feature">
                <div class="sp-ws-feature-icon" aria-hidden="true">
                  <lucide-icon [img]="Wallet" [size]="24" [strokeWidth]="1.6" />
                </div>
                <div>
                  <h3>Earnings &amp; Settlements</h3>
                  <p>Track your earnings, deductions and payments.</p>
                </div>
              </div>

              <div class="sp-ws-feature">
                <div class="sp-ws-feature-icon" aria-hidden="true">
                  <lucide-icon [img]="BarChart3" [size]="24" [strokeWidth]="1.6" />
                </div>
                <div>
                  <h3>Performance &amp; Insights</h3>
                  <p>Understand your sales and business performance.</p>
                </div>
              </div>
            </div>

            <a class="sp-btn-primary sp-ws-cta" routerLink="/seller/register">
              <span>Explore Seller Workspace</span>
              <lucide-icon [img]="ArrowRight" [size]="18" [strokeWidth]="1.75" aria-hidden="true" />
            </a>
          </div>

          <div class="sp-ws-showcase" aria-label="ODOP Seller Workspace desktop and mobile preview">
            <div class="sp-ws-glow" aria-hidden="true"></div>

            <!-- Laptop Mockup -->
            <div class="sp-ws-laptop">
              <div class="sp-ws-laptop-lid">
                <div class="sp-ws-laptop-screen">
                  <!-- Dashboard Header -->
                  <div class="sp-ws-app-header">
                    <div class="sp-ws-app-brand">
                      <img src="/images/odop-logo.webp" alt="ODOP Odisha" />
                      <span>Seller Workspace</span>
                    </div>
                    <div class="sp-ws-app-user">
                      <span class="sp-ws-app-notif" aria-hidden="true">🔔</span>
                      <div class="sp-ws-app-profile">
                        <strong>Maa Handloom</strong>
                        <span>Verified Seller</span>
                      </div>
                    </div>
                  </div>

                  <!-- Dashboard Body -->
                  <div class="sp-ws-app-body">
                    <aside class="sp-ws-app-sidebar" aria-hidden="true">
                      <span class="is-active">Overview</span>
                      <span>My Products</span>
                      <span>Orders</span>
                      <span>Inventory</span>
                      <span>Settlements</span>
                      <span>Reports &amp; Insights</span>
                      <span>Help &amp; Support</span>
                    </aside>

                    <div class="sp-ws-app-main">
                      <div class="sp-ws-app-welcome">
                        <strong>Welcome back, Maa Handloom</strong>
                        <span>Here's how your store is performing today.</span>
                      </div>

                      <div class="sp-ws-kpis">
                        <div class="sp-ws-kpi">
                          <span>Total Sales</span>
                          <strong>₹24,850</strong>
                          <em>+18%</em>
                        </div>
                        <div class="sp-ws-kpi">
                          <span>New Orders</span>
                          <strong>18</strong>
                          <em>+6%</em>
                        </div>
                        <div class="sp-ws-kpi">
                          <span>Active Products</span>
                          <strong>42</strong>
                        </div>
                        <div class="sp-ws-kpi">
                          <span>Pending Actions</span>
                          <strong class="is-warn">3</strong>
                        </div>
                      </div>

                      <div class="sp-ws-charts">
                        <div class="sp-ws-chart-card">
                          <div class="sp-ws-chart-head">
                            <span>Sales Overview</span>
                            <strong>₹24,850</strong>
                          </div>
                          <div class="sp-ws-bars" aria-hidden="true">
                            <span style="height: 36%"><em>Apr</em></span>
                            <span style="height: 48%"><em>May</em></span>
                            <span style="height: 44%"><em>Jun</em></span>
                            <span style="height: 62%"><em>Jul</em></span>
                            <span style="height: 70%"><em>Aug</em></span>
                            <span class="is-peak" style="height: 92%"><em>Sep</em></span>
                          </div>
                        </div>

                        <div class="sp-ws-chart-card">
                          <div class="sp-ws-chart-head">
                            <span>Order Status</span>
                          </div>
                          <div class="sp-ws-status-row">
                            <div class="sp-ws-donut" aria-hidden="true">
                              <strong>18</strong>
                              <span>Orders</span>
                            </div>
                            <ul class="sp-ws-status-legend">
                              <li><i class="is-green"></i>Confirmed <strong>12</strong></li>
                              <li><i class="is-amber"></i>Processing <strong>4</strong></li>
                              <li><i class="is-purple"></i>Shipped <strong>2</strong></li>
                            </ul>
                          </div>
                        </div>
                      </div>

                      <div class="sp-ws-orders">
                        <div class="sp-ws-orders-head">
                          <span>Recent Orders</span>
                          <span>View All →</span>
                        </div>
                        <div class="sp-ws-order-row">
                          <span>Silver Filigree Jewellery</span>
                          <span class="sp-ws-order-id">#ODP78421</span>
                          <span>₹5,200</span>
                          <span class="sp-ws-badge is-green">Confirmed</span>
                        </div>
                        <div class="sp-ws-order-row">
                          <span>Terracotta Handicrafts</span>
                          <span class="sp-ws-order-id">#ODP78420</span>
                          <span>₹3,850</span>
                          <span class="sp-ws-badge is-purple">Shipped</span>
                        </div>
                        <div class="sp-ws-order-row">
                          <span>Sambalpuri Handloom</span>
                          <span class="sp-ws-order-id">#ODP78419</span>
                          <span>₹7,600</span>
                          <span class="sp-ws-badge is-amber">Processing</span>
                        </div>
                        <div class="sp-ws-order-row">
                          <span>Bamboo &amp; Cane Products</span>
                          <span class="sp-ws-order-id">#ODP78418</span>
                          <span>₹2,400</span>
                          <span class="sp-ws-badge is-green">Confirmed</span>
                        </div>
                        <div class="sp-ws-order-row">
                          <span>Pattachitra Artwork</span>
                          <span class="sp-ws-order-id">#ODP78417</span>
                          <span>₹4,900</span>
                          <span class="sp-ws-badge is-purple">Shipped</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="sp-ws-laptop-base" aria-hidden="true">
                <div class="sp-ws-laptop-notch"></div>
              </div>
            </div>

            <!-- Smartphone Mockup -->
            <div class="sp-ws-phone" aria-hidden="true">
              <div class="sp-ws-phone-screen">
                <div class="sp-ws-phone-header">
                  <img src="/images/odop-logo.webp" alt="" />
                  <div>
                    <strong>Maa Handloom</strong>
                    <span>Verified Seller</span>
                  </div>
                </div>
                <div class="sp-ws-phone-grid">
                  <div><strong>Products</strong><span>42</span></div>
                  <div><strong>Orders</strong><span>18</span></div>
                  <div><strong>Inventory</strong><span>In Stock</span></div>
                  <div><strong>Earnings</strong><span>₹24,850</span></div>
                </div>
                <div class="sp-ws-phone-sales">
                  <span>Today's Sales</span>
                  <strong>₹24,850 <em>+18%</em></strong>
                </div>
                <div class="sp-ws-phone-nav">
                  <span class="is-active">Home</span>
                  <span>Products</span>
                  <span>Orders</span>
                  <span>More</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 10: FINAL CONVERSION -->
      <section class="sp-conversion" aria-labelledby="sp-conv-heading">
        <div class="sp-container sp-conversion-inner">
          <h2 id="sp-conv-heading">Let Your Craft <em>Reach Further.</em></h2>
          <p>Begin your seller journey and bring Odisha’s craftsmanship to a wider marketplace.</p>
          <div class="sp-conversion-actions">
            <a class="sp-btn-primary sp-btn-primary--lg" routerLink="/seller/dashboard">
              <span>Start Selling</span>
              <lucide-icon [img]="ArrowRight" [size]="18" [strokeWidth]="1.75" aria-hidden="true" />
            </a>
            @if (auth.hasSubmittedApplication()) {
              <a class="sp-btn-secondary" routerLink="/seller/track-application">Track Application</a>
            }
          </div>
        </div>
      </section>

      <!-- SHARED GLOBAL FOOTER -->
      <odop-footer />
    </main>
  `,
})
export class SellerAcquisitionComponent {
  readonly auth = inject(SellerAuthService)
  readonly ArrowRight = ArrowRight
  readonly BadgeCheck = BadgeCheck
  readonly BarChart3 = BarChart3
  readonly BookOpen = BookOpen
  readonly Check = Check
  readonly ChevronDown = ChevronDown
  readonly Download = Download
  readonly FileCheck = FileCheck
  readonly FileText = FileText
  readonly FolderCheck = FolderCheck
  readonly Globe = Globe
  readonly MapPin = MapPin
  readonly PackageCheck = PackageCheck
  readonly Phone = Phone
  readonly Play = Play
  readonly Receipt = Receipt
  readonly ShieldCheck = ShieldCheck
  readonly Store = Store
  readonly Truck = Truck
  readonly Users = Users
  readonly Video = Video
  readonly Wallet = Wallet

  readonly benefits = BENEFITS
  readonly checklistLang = signal<'en' | 'or'>('en')
  readonly eligibilityCategories = ELIGIBILITY_CATEGORIES
  readonly journeyStages = JOURNEY_STAGES
  readonly documentGroups = DOCUMENT_GROUPS
  readonly sellCategories = SELL_CATEGORIES
  readonly faqs = FAQS

  readonly activeEligibility = signal(0)
  readonly activeStage = signal(0)
  readonly openFaq = signal(-1)

  readonly selectedEligibility = () => this.eligibilityCategories[this.activeEligibility()]
  readonly currentStage = () => this.journeyStages[this.activeStage()]
}
