import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core'
import { CurrencyPipe } from '@angular/common'
import { RouterLink } from '@angular/router'
import {
  LucideAngularModule,
  Plus,
  PackageCheck,
  Boxes,
  MapPin,
  ChevronDown,
  TrendingUp,
  ShoppingCart,
  Landmark,
  ChevronRight,
  BarChart3,
  Award,
  BellRing,
  Truck,
  AlertTriangle,
} from 'lucide-angular'
import { SellerPortalService } from '../services/seller-portal.service'

type SalesPeriod = 'Weekly' | 'Monthly' | 'Yearly'
type KpiPeriod = 'This Week' | 'This Month' | 'This Year'
type DistrictMetric = 'Orders' | 'Sales'

interface ChartPoint {
  label: string
  value: number
  display: string
  x: number
  y: number
}

const SALES_SERIES: Record<SalesPeriod, { total: number; growth: string; points: { label: string; value: number; display: string }[] }> = {
  Weekly: {
    total: 64850,
    growth: '+14.2%',
    points: [
      { label: 'Mon', value: 8200, display: '₹8,200' },
      { label: 'Tue', value: 9400, display: '₹9,400' },
      { label: 'Wed', value: 7800, display: '₹7,800' },
      { label: 'Thu', value: 11200, display: '₹11,200' },
      { label: 'Fri', value: 13650, display: '₹13,650' },
      { label: 'Sat', value: 14600, display: '₹14,600' },
    ],
  },
  Monthly: {
    total: 253262,
    growth: '+18.4%',
    points: [
      { label: 'Jul', value: 98000, display: '₹98,000' },
      { label: 'Aug', value: 124000, display: '₹1,24,000' },
      { label: 'Sep', value: 172000, display: '₹1,72,000' },
      { label: 'Oct', value: 188000, display: '₹1,88,000' },
      { label: 'Nov', value: 228000, display: '₹2,28,000' },
      { label: 'Dec', value: 253262, display: '₹2,53,262' },
    ],
  },
  Yearly: {
    total: 2480500,
    growth: '+26.8%',
    points: [
      { label: '2020', value: 620000, display: '₹6.2L' },
      { label: '2021', value: 980000, display: '₹9.8L' },
      { label: '2022', value: 1340000, display: '₹13.4L' },
      { label: '2023', value: 1860000, display: '₹18.6L' },
      { label: '2024', value: 2180000, display: '₹21.8L' },
      { label: '2025', value: 2480500, display: '₹24.8L' },
    ],
  },
}

const DISTRICT_DATA: Record<DistrictMetric, { name: string; pct: number; valueLabel: string }[]> = {
  Orders: [
    { name: 'Khordha', pct: 42, valueLabel: '42%' },
    { name: 'Cuttack', pct: 24, valueLabel: '24%' },
    { name: 'Puri', pct: 18, valueLabel: '18%' },
    { name: 'Sambalpur', pct: 10, valueLabel: '10%' },
    { name: 'Other Districts', pct: 6, valueLabel: '6%' },
  ],
  Sales: [
    { name: 'Khordha', pct: 48, valueLabel: '₹1.21L' },
    { name: 'Cuttack', pct: 22, valueLabel: '₹55.7K' },
    { name: 'Puri', pct: 16, valueLabel: '₹40.5K' },
    { name: 'Sambalpur', pct: 9, valueLabel: '₹22.8K' },
    { name: 'Other Districts', pct: 5, valueLabel: '₹12.6K' },
  ],
}

@Component({
  selector: 'odop-seller-dashboard',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CurrencyPipe, RouterLink, LucideAngularModule],
  template: `
    <div class="dash-stack">

      <!-- ══════════════════════════════════════════════════════════════════
           ROW 1: BUSINESS IDENTITY BANNER (50%) + QUICK ACTIONS (50%)
           ══════════════════════════════════════════════════════════════════ -->
      <section class="row-1" aria-label="Seller identity and quick actions">
        <!-- Business Identity Banner -->
        <div class="identity-banner">
          <div class="identity-fabric" aria-hidden="true">
            <img src="/images/ikat.webp" alt="" />
          </div>
          <div class="identity-scrim" aria-hidden="true"></div>

          <div class="identity-content">
            <div class="identity-text">
              <h1 class="identity-biz">Namaskar, {{ portal.profile().name }}!</h1>
              <p class="identity-greeting">{{ portal.profile().businessName }}</p>
              <p class="identity-loc">
                <lucide-icon [img]="MapPinIcon" [size]="14"></lucide-icon>
                {{ portal.profile().district }}, {{ portal.profile().state }}
              </p>
            </div>
          </div>
        </div>

        <!-- 3 Quick Action Cards -->
        <div class="quick-actions">
          <a class="premium-card qa-card" routerLink="/seller/products">
            <div class="qa-left">
              <span class="qa-icon qa-icon--burgundy">
                <lucide-icon [img]="PlusIcon" [size]="18"></lucide-icon>
              </span>
              <span class="qa-title">Add<br />Product</span>
            </div>
            <div class="qa-thumb" aria-hidden="true">
              <img src="/images/artisan-stage-thread.jpg" alt="" />
            </div>
          </a>

          <a class="premium-card qa-card" routerLink="/seller/orders">
            <div class="qa-left">
              <span class="qa-icon qa-icon--outline">
                <lucide-icon [img]="PackageCheckIcon" [size]="18"></lucide-icon>
              </span>
              <span class="qa-title">Process<br />Order</span>
            </div>
            <div class="qa-thumb" aria-hidden="true">
              <img src="/images/artisan-stage-creation.jpg" alt="" />
            </div>
          </a>

          <a class="premium-card qa-card" routerLink="/seller/inventory">
            <div class="qa-left">
              <span class="qa-icon qa-icon--outline">
                <lucide-icon [img]="BoxesIcon" [size]="18"></lucide-icon>
              </span>
              <span class="qa-title">Update<br />Stock</span>
            </div>
            <div class="qa-thumb" aria-hidden="true">
              <img src="/images/artisan-stage-weaving.jpg" alt="" />
            </div>
          </a>
        </div>
      </section>

      <!-- ══════════════════════════════════════════════════════════════════
           ROW 2: 4 NEUMORPHIC KPI CARDS
           ══════════════════════════════════════════════════════════════════ -->
      <section class="row-2" aria-label="Key business metrics">
        <!-- 1. Total Sales -->
        <article class="neo-card kpi-card kpi-card--sales">
          <div class="kpi-body">
            <div class="kpi-head">
              <span class="neo-icon">
                <lucide-icon [img]="TrendingUpIcon" [size]="20"></lucide-icon>
              </span>
              <div class="kpi-sales-col">
                <h2 class="kpi-title">Total Sales</h2>
                <button type="button" class="kpi-period-btn neo-button" (click)="cycleKpiPeriod()">
                  {{ kpiPeriod() }}
                  <lucide-icon [img]="ChevronDownIcon" [size]="13"></lucide-icon>
                </button>
                <div class="kpi-value">{{ kpiSalesAmount() | currency:'INR':'symbol':'1.0-0' }}</div>
                <div class="kpi-badge-success">
                  <span>↑ 18.4% this month</span>
                </div>
              </div>
            </div>
          </div>
        </article>

        <!-- 2. Active Products -->
        <article class="neo-card kpi-card">
          <div class="kpi-head">
            <span class="neo-icon">
              <lucide-icon [img]="BoxesIcon" [size]="26"></lucide-icon>
            </span>
            <div>
              <h2 class="kpi-title">Active Products</h2>
              <div class="kpi-value">{{ portal.activeProductCount() }}</div>
              <p class="kpi-sub">Across 3 categories</p>
            </div>
          </div>

          <div class="cat-bars">
            <div class="cat-bar-item">
              <span class="cat-count">6</span>
              <span class="cat-pill cat-pill--wine"></span>
              <span class="cat-name">Handloom</span>
            </div>
            <div class="cat-bar-item">
              <span class="cat-count">4</span>
              <span class="cat-pill cat-pill--gold"></span>
              <span class="cat-name">Crafts</span>
            </div>
            <div class="cat-bar-item">
              <span class="cat-count">2</span>
              <span class="cat-pill cat-pill--sand"></span>
              <span class="cat-name">Jewellery</span>
            </div>
          </div>
        </article>

        <!-- 3. Open Orders -->
        <article class="neo-card kpi-card">
          <div class="kpi-head">
            <span class="neo-icon">
              <lucide-icon [img]="ShoppingCartIcon" [size]="20"></lucide-icon>
            </span>
            <div>
              <h2 class="kpi-title">Open Orders</h2>
              <div class="kpi-value">{{ portal.pendingOrdersCount() }}</div>
              <p class="kpi-sub">3 ready to dispatch</p>
            </div>
          </div>

          <svg class="orders-spark" viewBox="0 0 220 46" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="ordersSparkGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#792622" stop-opacity="0.22"/>
                <stop offset="100%" stop-color="#792622" stop-opacity="0.0"/>
              </linearGradient>
            </defs>
            <path d="M 8 38 L 42 30 L 76 32 L 110 24 L 144 26 L 178 16 L 212 6 L 212 46 L 8 46 Z" fill="url(#ordersSparkGrad)"/>
            <path d="M 8 38 L 42 30 L 76 32 L 110 24 L 144 26 L 178 16 L 212 6" fill="none" stroke="#792622" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="8" cy="38" r="3" fill="#792622"/>
            <circle cx="42" cy="30" r="3" fill="#792622"/>
            <circle cx="76" cy="32" r="3" fill="#792622"/>
            <circle cx="110" cy="24" r="3" fill="#792622"/>
            <circle cx="144" cy="26" r="3" fill="#792622"/>
            <circle cx="178" cy="16" r="3" fill="#792622"/>
            <circle cx="212" cy="6" r="3.5" fill="#581519"/>
          </svg>
        </article>

        <!-- 4. Pending Settlement -->
        <article class="neo-card kpi-card kpi-card--settlement">
          <div class="kpi-head">
            <span class="neo-icon">
              <lucide-icon [img]="LandmarkIcon" [size]="20"></lucide-icon>
            </span>
            <div>
              <h2 class="kpi-title">Pending Settlement</h2>
              <div class="kpi-value">{{ portal.pendingSettlementAmount() | currency:'INR':'symbol':'1.0-0' }}</div>
              <p class="kpi-sub">Awaiting bank transfer</p>
            </div>
          </div>

          <div class="settlement-ikat" aria-hidden="true">
            <img src="/images/ikat.webp" alt="" />
          </div>
        </article>
      </section>

      <!-- ══════════════════════════════════════════════════════════════════
           ROW 3: CONNECTED DEEP BURGUNDY SALES WORKSPACE (60:40)
           ══════════════════════════════════════════════════════════════════ -->
      <section class="row-3" aria-label="Sales performance and top selling products">
        <!-- Left: Sales Performance -->
        <article class="burgundy-card sales-card">
          <div class="burgundy-card-head">
            <div class="burgundy-title-wrap">
              <lucide-icon [img]="BarChart3Icon" [size]="19"></lucide-icon>
              <h2>Sales Performance</h2>
            </div>

            <div class="period-switch" role="tablist" aria-label="Sales period">
              @for (p of periods; track p) {
                <button
                  type="button"
                  role="tab"
                  [attr.aria-selected]="salesPeriod() === p"
                  [class.is-active]="salesPeriod() === p"
                  (click)="salesPeriod.set(p)">
                  {{ p }}
                </button>
              }
            </div>
          </div>

          <div class="sales-headline">
            <span class="sales-total">{{ currentSeries().total | currency:'INR':'symbol':'1.0-0' }}</span>
            <span class="sales-growth-pill">▲ {{ currentSeries().growth }} compared with last month</span>
          </div>

          <!-- Warm Gold Smooth Area Chart -->
          <div class="chart-wrap">
            <svg class="sales-svg" viewBox="0 0 600 185" preserveAspectRatio="none" role="img" aria-label="Sales performance area chart">
              <defs>
                <linearGradient id="goldAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#D4AA72" stop-opacity="0.48"/>
                  <stop offset="100%" stop-color="#D4AA72" stop-opacity="0.02"/>
                </linearGradient>
              </defs>

              <!-- Subtle horizontal gridlines -->
              @for (gy of [35, 70, 105, 140]; track gy) {
                <line x1="48" [attr.y1]="gy" x2="585" [attr.y2]="gy" stroke="rgba(255,249,243,0.1)" stroke-dasharray="3 4"/>
              }

              <!-- Y-axis labels -->
              <text x="8" y="39" class="chart-axis">₹3.0L</text>
              <text x="8" y="74" class="chart-axis">₹2.0L</text>
              <text x="8" y="109" class="chart-axis">₹1.5L</text>
              <text x="8" y="144" class="chart-axis">₹1.0L</text>

              <!-- Area + Line -->
              <path [attr.d]="chartAreaPath()" fill="url(#goldAreaGrad)" />
              <path [attr.d]="chartLinePath()" fill="none" stroke="#E5C99C" stroke-width="2.6" stroke-linecap="round" />

              <!-- Data Points -->
              @for (pt of chartPoints(); track pt.label; let idx = $index) {
                <g class="chart-pt" (mouseenter)="hoveredPointIdx.set(idx)" (mouseleave)="hoveredPointIdx.set(null)">
                  <circle [attr.cx]="pt.x" [attr.cy]="pt.y" r="10" fill="transparent" />
                  <circle
                    [attr.cx]="pt.x"
                    [attr.cy]="pt.y"
                    [attr.r]="activePointIdx() === idx ? 5.5 : 4"
                    fill="#FFFCF7"
                    stroke="#D4AA72"
                    stroke-width="2.2" />
                  <text [attr.x]="pt.x" y="172" text-anchor="middle" class="chart-axis-x">{{ pt.label }}</text>
                </g>
              }
            </svg>

            <!-- Active Tooltip -->
            @if (activePoint(); as pt) {
              <div class="chart-tooltip" [style.left.%]="(pt.x / 600) * 100">
                <span class="tt-label">{{ pt.label }} 2024</span>
                <strong class="tt-val">{{ pt.display }}</strong>
              </div>
            }
          </div>
        </article>

        <!-- Right: Top-Selling Products -->
        <article class="burgundy-card top-products-card">
          <div class="burgundy-card-head">
            <div class="burgundy-title-wrap">
              <lucide-icon [img]="AwardIcon" [size]="19"></lucide-icon>
              <h2>Top-Selling Products</h2>
            </div>
            <a class="view-all-link" routerLink="/seller/products">
              View All <lucide-icon [img]="ChevronRightIcon" [size]="14"></lucide-icon>
            </a>
          </div>

          <div class="top-prod-list">
            @for (prod of topThreeProducts(); track prod.id) {
              <a class="top-prod-row" routerLink="/seller/products">
                <img class="top-prod-img" [src]="prod.image" [alt]="prod.name" />
                <div class="top-prod-info">
                  <div class="top-prod-name">{{ prod.name }}</div>
                  <div class="top-prod-meta">Handicrafts · {{ prod.price | currency:'INR':'symbol':'1.0-0' }}/unit</div>
                </div>
                <div class="top-prod-sales">
                  <strong>{{ prod.sales }}</strong>
                  <span>Units sold</span>
                </div>
                <lucide-icon [img]="ChevronRightIcon" [size]="16" class="top-prod-arrow"></lucide-icon>
              </a>
            }
          </div>
        </article>
      </section>

      <!-- ══════════════════════════════════════════════════════════════════
           ROW 4: WHAT NEEDS YOUR ATTENTION
           ══════════════════════════════════════════════════════════════════ -->
      <section class="premium-card attention-bar" aria-label="What needs your attention">
        <div class="att-head">
          <span class="att-icon">
            <lucide-icon [img]="BellRingIcon" [size]="18"></lucide-icon>
          </span>
          <div>
            <h2>What Needs Your Attention</h2>
            <p>3 pending tasks</p>
          </div>
        </div>

        <div class="att-divider" aria-hidden="true"></div>

        <div class="att-item">
          <lucide-icon [img]="ShoppingCartIcon" [size]="17" class="att-item-icon"></lucide-icon>
          <div class="att-item-text">
            <strong>You have 3 new orders</strong>
            <span>Review and confirm your orders.</span>
          </div>
          <a class="brand-button" routerLink="/seller/orders">Review Orders</a>
        </div>

        <div class="att-divider" aria-hidden="true"></div>

        <div class="att-item">
          <lucide-icon [img]="AlertTriangleIcon" [size]="17" class="att-item-icon"></lucide-icon>
          <div class="att-item-text">
            <strong>Your product is running low on stock</strong>
            <span>Sambalpuri Cotton Dupatta · Only 4 units left.</span>
          </div>
          <a class="brand-button" routerLink="/seller/inventory">Update Stock</a>
        </div>

        <div class="att-divider" aria-hidden="true"></div>

        <div class="att-item">
          <lucide-icon [img]="TruckIcon" [size]="17" class="att-item-icon"></lucide-icon>
          <div class="att-item-text">
            <strong>2 orders are ready for dispatch</strong>
            <span>Complete your shipment preparation.</span>
          </div>
          <a class="brand-button" routerLink="/seller/orders">Manage Shipment</a>
        </div>
      </section>

      <!-- ══════════════════════════════════════════════════════════════════
           ROW 5: BUSINESS INSIGHTS
           ══════════════════════════════════════════════════════════════════ -->
      <section class="premium-card insights-card" aria-label="Business insights">
        <div class="insights-head">
          <lucide-icon [img]="BarChart3Icon" [size]="18"></lucide-icon>
          <h2>Business Insights</h2>
        </div>

        <div class="insights-grid">
          <!-- 1. Where Your Products Sell Most -->
          <div class="insight-col">
            <div class="insight-subhead">
              <h3>Where Your Products Sell Most</h3>
              <div class="mini-toggle" role="tablist" aria-label="District metric">
                <button type="button" [class.is-active]="districtMetric() === 'Orders'" (click)="districtMetric.set('Orders')">Orders</button>
                <button type="button" [class.is-active]="districtMetric() === 'Sales'" (click)="districtMetric.set('Sales')">Sales</button>
              </div>
            </div>

            <div class="district-list">
              @for (d of currentDistricts(); track d.name) {
                <div class="district-row">
                  <span class="district-name">{{ d.name }}</span>
                  <div class="district-track">
                    <div class="district-fill" [style.width.%]="d.pct"></div>
                  </div>
                  <span class="district-val">{{ d.valueLabel }}</span>
                </div>
              }
            </div>
          </div>

          <!-- 2. Category Performance Donut -->
          <div class="insight-col insight-col--bordered">
            <h3 class="insight-title">Category Performance</h3>
            <div class="donut-layout">
              <div class="donut-wrap">
                <svg viewBox="0 0 120 120" class="donut-svg" role="img" aria-label="Category performance donut chart">
                  <circle cx="60" cy="60" r="44" fill="none" stroke="#F0DFCF" stroke-width="14"/>
                  <!-- Handloom 45% (circumference ~276.46 -> 124.4) -->
                  <circle cx="60" cy="60" r="44" fill="none" stroke="#581519" stroke-width="14" stroke-dasharray="124.4 276.5" stroke-dashoffset="0" transform="rotate(-90 60 60)"/>
                  <!-- Handicrafts 30% (82.9) -->
                  <circle cx="60" cy="60" r="44" fill="none" stroke="#C58B3B" stroke-width="14" stroke-dasharray="82.9 276.5" stroke-dashoffset="-124.4" transform="rotate(-90 60 60)"/>
                  <!-- Jewellery 15% (41.5) -->
                  <circle cx="60" cy="60" r="44" fill="none" stroke="#E0AE66" stroke-width="14" stroke-dasharray="41.5 276.5" stroke-dashoffset="-207.3" transform="rotate(-90 60 60)"/>
                </svg>
                <div class="donut-center">
                  <strong>45%</strong>
                  <span>Handloom</span>
                </div>
              </div>

              <ul class="donut-legend">
                <li><span class="dot dot--wine"></span><span>Handloom</span><strong>45%</strong></li>
                <li><span class="dot dot--gold"></span><span>Handicrafts</span><strong>30%</strong></li>
                <li><span class="dot dot--amber"></span><span>Jewellery</span><strong>15%</strong></li>
                <li><span class="dot dot--sand"></span><span>Others</span><strong>10%</strong></li>
              </ul>
            </div>
          </div>

          <!-- 3. Order Completion Gauge -->
          <div class="insight-col insight-col--bordered">
            <h3 class="insight-title">Order Completion</h3>
            <div class="gauge-layout">
              <div class="gauge-wrap">
                <svg viewBox="0 0 160 95" class="gauge-svg" role="img" aria-label="Order completion 82 percent">
                  <path d="M 18 82 A 62 62 0 0 1 142 82" fill="none" stroke="#EFE0D0" stroke-width="14" stroke-linecap="round"/>
                  <path d="M 18 82 A 62 62 0 0 1 142 82" fill="none" stroke="#792622" stroke-width="14" stroke-linecap="round" stroke-dasharray="159.5 194.8"/>
                </svg>
                <div class="gauge-center">
                  <strong>82%</strong>
                  <span>Delivered</span>
                </div>
              </div>

              <div class="gauge-stats">
                <div class="g-stat"><span>Total orders</span><strong>100</strong></div>
                <div class="g-stat"><span>Delivered</span><strong>82</strong></div>
                <div class="g-stat"><span>In progress</span><strong>18</strong></div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  `,
  styles: [`
    :host {
      display: block;
      color: #291815;
    }

    .dash-stack {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    /* ─── Shared Premium Neumorphic Card ───────────────────────────────── */
    .premium-card {
      position: relative;
      border-radius: 24px;
      padding: 20px 22px;
      background: linear-gradient(145deg, #FBF2EA 0%, #F7E8DC 100%);
      border: 1px solid rgba(255, 255, 255, 0.85);
      box-shadow:
        8px 8px 18px rgba(172, 128, 94, 0.20),
        -7px -7px 16px rgba(255, 255, 255, 0.92);
      min-width: 0;
    }

    .brand-button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 8px 16px;
      border-radius: 999px;
      background: linear-gradient(135deg, #792622 0%, #581519 100%);
      color: #FFF9F3;
      font-size: 12.5px;
      font-weight: 600;
      text-decoration: none;
      white-space: nowrap;
      box-shadow: 0 4px 10px rgba(88, 21, 25, 0.24), inset 0 1px 1px rgba(255, 255, 255, 0.25);
      transition: transform 0.16s ease, box-shadow 0.16s ease;
    }

    .brand-button:hover {
      transform: translateY(-1px);
      box-shadow: 0 6px 14px rgba(88, 21, 25, 0.3);
    }

    /* ─── Row 1: Identity Banner + Quick Actions ───────────────────────── */
    .row-1 {
      display: grid;
      grid-template-columns: 1.05fr 1fr;
      gap: 20px;
      align-items: stretch;
    }

    .identity-banner {
      position: relative;
      border-radius: 24px;
      padding: 20px 26px;
      overflow: hidden;
      background: linear-gradient(115deg, #350B0E 0%, #581519 52%, #792622 100%);
      color: #FFF9F3;
      display: flex;
      align-items: center;
      box-shadow:
        0 12px 26px rgba(53, 11, 14, 0.22),
        inset 0 1px 1px rgba(255, 255, 255, 0.22);
      min-height: 112px;
    }

    .identity-fabric {
      position: absolute;
      top: 0;
      right: 0;
      bottom: 0;
      width: 52%;
      pointer-events: none;
    }

    .identity-fabric img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      opacity: 0.72;
    }

    .identity-scrim {
      position: absolute;
      inset: 0;
      background: linear-gradient(90deg, #350B0E 0%, #581519 46%, rgba(88, 21, 25, 0.15) 100%);
      pointer-events: none;
    }

    .identity-content {
      position: relative;
      z-index: 2;
      display: flex;
      align-items: center;
      gap: 18px;
    }

    .identity-emblem {
      width: 66px;
      height: 66px;
      border-radius: 18px;
      background: linear-gradient(145deg, #FFF7E8 0%, #F2DEC0 100%);
      display: grid;
      place-items: center;
      flex-shrink: 0;
      box-shadow: 0 6px 14px rgba(0, 0, 0, 0.22), inset 0 1px 2px #FFFFFF;
    }

    .identity-emblem svg {
      width: 44px;
      height: 44px;
    }

    .identity-biz {
      margin: 0;
      font-family: Georgia, 'Playfair Display', serif;
      font-size: 24px;
      font-weight: 700;
      line-height: 1.15;
      color: #FFF9F3;
    }

    .identity-greeting {
      margin: 4px 0 2px;
      font-size: 14.5px;
      color: rgba(255, 249, 243, 0.92);
    }

    .identity-loc {
      margin: 0;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      font-size: 12.5px;
      color: #E5C99C;
    }

    .quick-actions {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 14px;
    }

    .qa-card {
      padding: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      gap: 10px;
      text-decoration: none;
      color: #291815;
      overflow: hidden;
      transition: transform 0.18s ease, box-shadow 0.18s ease;
    }

    .qa-card:hover {
      transform: translateY(-2px);
      box-shadow:
        12px 14px 26px rgba(145, 98, 60, 0.24),
        -9px -9px 20px rgba(255, 255, 255, 0.96),
        inset 2px 2px 4px rgba(255, 255, 255, 0.98),
        inset -2px -2px 5px rgba(186, 142, 104, 0.24);
    }

    .qa-card:active {
      transform: translateY(0);
      box-shadow:
        inset 5px 5px 10px rgba(145, 98, 60, 0.18),
        inset -5px -5px 10px rgba(255, 255, 255, 0.88);
    }

    .qa-left {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 10px;
      z-index: 2;
    }

    .qa-icon {
      width: 38px;
      height: 38px;
      border-radius: 12px;
      display: grid;
      place-items: center;
    }

    .qa-icon--burgundy {
      background: linear-gradient(145deg, #852A26, #581519);
      color: #FFF9F3;
      box-shadow:
        4px 4px 10px rgba(88, 21, 25, 0.28),
        -3px -3px 8px rgba(255, 255, 255, 0.85),
        inset 1px 1px 2px rgba(255, 255, 255, 0.28);
    }

    .qa-icon--outline {
      background: transparent;
      color: #581519;
      border: 0;
      box-shadow: none;
    }

    .qa-title {
      font-size: 14.5px;
      font-weight: 700;
      line-height: 1.2;
      color: #350B0E;
    }

    .qa-thumb {
      position: absolute;
      top: 0;
      right: 0;
      bottom: 0;
      width: 62%;
      pointer-events: none;
      z-index: 1;
      -webkit-mask-image: linear-gradient(to right, transparent 0%, rgba(0, 0, 0, 0.35) 38%, rgba(0, 0, 0, 0.88) 100%);
      mask-image: linear-gradient(to right, transparent 0%, rgba(0, 0, 0, 0.35) 38%, rgba(0, 0, 0, 0.88) 100%);
    }

    .qa-thumb img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      opacity: 0.78;
    }

    /* ─── Row 2: Pure Neumorphic KPI Cards ─────────────────────────────── */
    .row-2 {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 20px;
    }

    .neo-card {
      position: relative;
      isolation: isolate;
      min-width: 0;
      min-height: 134px;
      padding: 14px 18px;
      border: none;
      border-radius: 22px;
      background: linear-gradient(145deg, #F5E4D5 0%, #EFE0D1 55%, #E7D2BF 100%);
      box-shadow:
        9px 9px 20px #D8BFAE,
        -9px -9px 20px #FFF8F1,
        inset 1px 1px 2px #FFFAF5,
        inset -1px -1px 2px #E3CBB9;
      transition: box-shadow 280ms ease, transform 280ms ease;
    }

    .neo-card::before {
      content: '';
      position: absolute;
      inset: 0;
      border-radius: inherit;
      background: radial-gradient(ellipse at 10% 0%, rgba(255, 255, 255, 0.30), transparent 65%);
      pointer-events: none;
      z-index: -1;
    }

    .neo-icon {
      width: 36px;
      height: 36px;
      border-radius: 10px;
      display: grid;
      place-items: center;
      flex-shrink: 0;
      background: linear-gradient(145deg, #FFF1E3, #F0D8C0);
      box-shadow:
        3px 3px 7px #DCC2AA,
        -3px -3px 7px #FFF9F3;
      color: #761219;
    }

    .neo-button {
      transition: transform 200ms ease, box-shadow 200ms ease;
    }

    .neo-button:active {
      transform: scale(0.97);
      box-shadow:
        inset 4px 4px 8px #D8BFAE,
        inset -4px -4px 8px #FFF8F1;
    }

    .kpi-card {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      overflow: hidden;
    }

    .kpi-card--sales {
      flex-direction: row;
      align-items: stretch;
      box-shadow:
        9px 9px 20px #D8BFAE,
        -9px -9px 20px #FFF8F1,
        inset 2px 2px 6px rgba(255, 250, 245, 0.95),
        inset -4px -4px 12px rgba(182, 134, 96, 0.25);
    }

    .kpi-body {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      z-index: 2;
      width: 100%;
    }

    .kpi-head {
      display: flex;
      align-items: flex-start;
      gap: 12px;
    }

    .kpi-title {
      margin: 0;
      font-size: 15px;
      font-weight: 600;
      line-height: 1.3;
      color: #493029;
    }

    .kpi-period-btn {
      margin-top: 2px;
      padding: 2px 6px;
      margin-left: -6px;
      border: 0;
      border-radius: 8px;
      background: transparent;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      font-size: 13px;
      font-weight: 500;
      color: #806356;
      cursor: pointer;
    }

    .kpi-value {
      font-size: 24px;
      font-weight: 700;
      letter-spacing: -0.4px;
      color: #581519;
      line-height: 1.15;
      margin-top: 4px;
    }

    .kpi-sub {
      font-size: 12px;
      font-weight: 500;
      color: #6B4F45;
      margin: 2px 0 0;
      line-height: 1.3;
    }

    .kpi-badge-success {
      display: inline-flex;
      align-items: center;
      width: fit-content;
      margin-top: 6px;
      padding: 4px 10px;
      border-radius: 999px;
      background: #E4EBD8;
      color: #2D5A3D;
      font-size: 12px;
      font-weight: 600;
    }

    .kpi-craft-art {
      position: absolute;
      right: -10px;
      bottom: -4px;
      width: 65%;
      height: 118%;
      object-fit: contain;
      object-position: bottom right;
      transform: scale(1.25);
      transform-origin: bottom right;
      pointer-events: none;
      z-index: 1;
      filter: drop-shadow(0 8px 14px rgba(73, 48, 41, 0.2));
    }

    .cat-bars {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 10px;
      margin-top: 8px;
      align-items: end;
    }

    .cat-bar-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
    }

    .cat-count {
      font-size: 13px;
      font-weight: 700;
      color: #350B0E;
    }

    .cat-pill {
      width: 100%;
      border-radius: 7px;
      box-shadow: 2px 3px 6px rgba(120, 72, 42, 0.16), inset 0 1px 1px rgba(255, 255, 255, 0.35);
    }

    .cat-pill--wine { height: 18px; background: linear-gradient(145deg, #8B2B2E, #581519); }
    .cat-pill--gold { height: 14px; background: linear-gradient(145deg, #D8A464, #B87D3E); }
    .cat-pill--sand { height: 10px; background: linear-gradient(145deg, #F5E6D8, #E2CEBC); }

    .cat-name {
      font-size: 11px;
      color: #72564C;
    }

    .orders-spark {
      width: 100%;
      height: 44px;
      margin-top: 6px;
      display: block;
    }

    .kpi-card--settlement {
      overflow: hidden;
    }

    .settlement-ikat {
      position: absolute;
      top: 0;
      right: 0;
      bottom: 0;
      width: 34%;
      clip-path: polygon(55% 0, 100% 0, 100% 100%, 0% 100%);
      pointer-events: none;
      z-index: 1;
    }

    .settlement-ikat img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .bank-meta {
      display: flex;
      flex-direction: column;
      flex: 1;
      line-height: 1.2;
    }

    .bank-label { font-size: 10.5px; color: rgba(255, 249, 243, 0.78); }
    .bank-num { font-weight: 700; letter-spacing: 0.04em; }

    /* ─── Row 3: Connected Deep Burgundy Sales Workspace ───────────────── */
    .row-3 {
      display: grid;
      grid-template-columns: 1.48fr 1fr;
      gap: 20px;
    }

    .burgundy-card {
      border-radius: 24px;
      padding: 22px 24px;
      background: linear-gradient(145deg, #792622 0%, #581519 48%, #350B0E 100%);
      color: #FFF9F3;
      box-shadow:
        0 14px 30px rgba(53, 11, 14, 0.24),
        inset 0 1px 1px rgba(255, 255, 255, 0.18);
      min-width: 0;
    }

    .burgundy-card-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
    }

    .burgundy-title-wrap {
      display: flex;
      align-items: center;
      gap: 9px;
      color: #E5C99C;
    }

    .burgundy-title-wrap h2 {
      margin: 0;
      font-size: 18px;
      font-weight: 700;
      color: #FFF9F3;
    }

    .period-switch {
      display: inline-flex;
      padding: 3px;
      border-radius: 999px;
      background: rgba(255, 249, 243, 0.12);
    }

    .period-switch button {
      border: 0;
      background: transparent;
      color: rgba(255, 249, 243, 0.8);
      padding: 5px 13px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
    }

    .period-switch button.is-active {
      background: #FFF9F3;
      color: #581519;
    }

    .sales-headline {
      display: flex;
      align-items: center;
      gap: 14px;
      flex-wrap: wrap;
      margin-top: 12px;
    }

    .sales-total {
      font-size: 32px;
      font-weight: 800;
      letter-spacing: -0.02em;
      color: #FFF9F3;
    }

    .sales-growth-pill {
      padding: 4px 12px;
      border-radius: 999px;
      background: #E4EBD8;
      color: #2D5A3D;
      font-size: 12px;
      font-weight: 700;
    }

    .chart-wrap {
      position: relative;
      margin-top: 14px;
    }

    .sales-svg {
      width: 100%;
      height: 185px;
      display: block;
    }

    .chart-axis,
    .chart-axis-x {
      fill: rgba(255, 249, 243, 0.72);
      font-size: 11px;
    }

    .chart-pt { cursor: pointer; }

    .chart-tooltip {
      position: absolute;
      top: 6px;
      transform: translateX(-50%);
      padding: 6px 12px;
      border-radius: 10px;
      background: rgba(44, 6, 8, 0.92);
      border: 1px solid rgba(229, 201, 156, 0.45);
      display: flex;
      flex-direction: column;
      align-items: center;
      pointer-events: none;
      white-space: nowrap;
    }

    .tt-label { font-size: 10px; color: #E5C99C; }
    .tt-val { font-size: 13px; color: #FFF9F3; }

    .view-all-link {
      display: inline-flex;
      align-items: center;
      gap: 3px;
      color: #E5C99C;
      font-size: 12.5px;
      font-weight: 600;
      text-decoration: none;
    }

    .top-prod-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
      margin-top: 16px;
    }

    .top-prod-row {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 9px 12px;
      border-radius: 16px;
      background: rgba(44, 6, 8, 0.34);
      border: 1px solid rgba(255, 249, 243, 0.1);
      color: #FFF9F3;
      text-decoration: none;
      transition: background 0.15s ease;
    }

    .top-prod-row:hover {
      background: rgba(44, 6, 8, 0.52);
    }

    .top-prod-img {
      width: 96px;
      height: 64px;
      border-radius: 12px;
      object-fit: cover;
      flex-shrink: 0;
    }

    .top-prod-info {
      flex: 1;
      min-width: 0;
    }

    .top-prod-name {
      font-size: 14px;
      font-weight: 700;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .top-prod-meta {
      font-size: 12px;
      color: rgba(255, 249, 243, 0.72);
      margin-top: 2px;
    }

    .top-prod-sales {
      text-align: right;
      display: flex;
      flex-direction: column;
    }

    .top-prod-sales strong { font-size: 16px; }
    .top-prod-sales span { font-size: 11px; color: rgba(255, 249, 243, 0.72); }
    .top-prod-arrow { color: #E5C99C; flex-shrink: 0; }

    /* ─── Row 4: What Needs Your Attention ─────────────────────────────── */
    .attention-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 18px;
      padding: 16px 22px;
    }

    .att-head {
      display: flex;
      align-items: center;
      gap: 12px;
      flex-shrink: 0;
    }

    .att-icon {
      width: 38px;
      height: 38px;
      border-radius: 12px;
      background: rgba(88, 21, 25, 0.08);
      color: #581519;
      display: grid;
      place-items: center;
    }

    .att-head h2 {
      margin: 0;
      font-size: 15px;
      font-weight: 700;
      color: #350B0E;
    }

    .att-head p {
      margin: 2px 0 0;
      font-size: 12px;
      color: #72564C;
    }

    .att-divider {
      width: 1px;
      height: 38px;
      background: #E7CDB9;
      flex-shrink: 0;
    }

    .att-item {
      display: flex;
      align-items: center;
      gap: 12px;
      flex: 1;
      min-width: 0;
    }

    .att-item-icon {
      color: #581519;
      flex-shrink: 0;
    }

    .att-item-text {
      display: flex;
      flex-direction: column;
      flex: 1;
      min-width: 0;
    }

    .att-item-text strong {
      font-size: 13px;
      color: #291815;
    }

    .att-item-text span {
      font-size: 11.5px;
      color: #72564C;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    /* ─── Row 5: Business Insights ─────────────────────────────────────── */
    .insights-head {
      display: flex;
      align-items: center;
      gap: 8px;
      color: #581519;
      margin-bottom: 16px;
    }

    .insights-head h2 {
      margin: 0;
      font-size: 17px;
      font-weight: 700;
      color: #350B0E;
    }

    .insights-grid {
      display: grid;
      grid-template-columns: 1.15fr 1fr 1fr;
      gap: 24px;
    }

    .insight-col--bordered {
      border-left: 1px solid #E7CDB9;
      padding-left: 24px;
    }

    .insight-subhead {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      margin-bottom: 14px;
    }

    .insight-subhead h3,
    .insight-title {
      margin: 0 0 14px;
      font-size: 14.5px;
      font-weight: 700;
      color: #350B0E;
    }

    .insight-subhead h3 { margin: 0; }

    .mini-toggle {
      display: inline-flex;
      padding: 2px;
      border-radius: 999px;
      background: #EFE0D0;
    }

    .mini-toggle button {
      border: 0;
      background: transparent;
      padding: 4px 11px;
      border-radius: 999px;
      font-size: 11.5px;
      font-weight: 600;
      color: #72564C;
      cursor: pointer;
    }

    .mini-toggle button.is-active {
      background: #581519;
      color: #FFF9F3;
    }

    .district-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .district-row {
      display: grid;
      grid-template-columns: 105px 1fr 48px;
      align-items: center;
      gap: 10px;
      font-size: 12.5px;
    }

    .district-name { color: #291815; font-weight: 500; }
    .district-val { text-align: right; font-weight: 700; color: #350B0E; }

    .district-track {
      height: 9px;
      border-radius: 999px;
      background: #EFE0D0;
      overflow: hidden;
    }

    .district-fill {
      height: 100%;
      border-radius: 999px;
      background: linear-gradient(90deg, #96333A, #581519);
    }

    .donut-layout,
    .gauge-layout {
      display: flex;
      align-items: center;
      gap: 20px;
    }

    .donut-wrap {
      position: relative;
      width: 118px;
      height: 118px;
      flex-shrink: 0;
    }

    .donut-svg { width: 100%; height: 100%; }

    .donut-center {
      position: absolute;
      inset: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }

    .donut-center strong { font-size: 20px; color: #350B0E; }
    .donut-center span { font-size: 11px; color: #72564C; }

    .donut-legend {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 8px;
      flex: 1;
      font-size: 12.5px;
    }

    .donut-legend li {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .donut-legend li strong { margin-left: auto; color: #350B0E; }
    .dot { width: 9px; height: 9px; border-radius: 50%; flex-shrink: 0; }
    .dot--wine { background: #581519; }
    .dot--gold { background: #C58B3B; }
    .dot--amber { background: #E0AE66; }
    .dot--sand { background: #F0DFCF; }

    .gauge-wrap {
      position: relative;
      width: 165px;
      flex-shrink: 0;
    }

    .gauge-svg { width: 100%; display: block; }

    .gauge-center {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 6px;
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .gauge-center strong { font-size: 24px; color: #350B0E; line-height: 1; }
    .gauge-center span { font-size: 12px; color: #72564C; margin-top: 2px; }

    .gauge-stats {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 10px;
      font-size: 13px;
    }

    .g-stat {
      display: flex;
      justify-content: space-between;
      color: #72564C;
    }

    .g-stat strong { color: #350B0E; }

    /* ─── Responsive Breakpoints ───────────────────────────────────────── */
    @media (max-width: 1200px) {
      .row-1,
      .row-3,
      .insights-grid {
        grid-template-columns: 1fr;
      }

      .row-2 {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }

      .attention-bar {
        flex-direction: column;
        align-items: stretch;
      }

      .att-divider {
        width: 100%;
        height: 1px;
      }

      .insight-col--bordered {
        border-left: 0;
        border-top: 1px solid #E7CDB9;
        padding-left: 0;
        padding-top: 18px;
      }
    }

    @media (max-width: 680px) {
      .row-2,
      .quick-actions {
        grid-template-columns: 1fr;
      }
    }
  `],
})
export class SellerDashboardComponent {
  readonly portal = inject(SellerPortalService)

  readonly PlusIcon = Plus
  readonly PackageCheckIcon = PackageCheck
  readonly BoxesIcon = Boxes
  readonly MapPinIcon = MapPin
  readonly ChevronDownIcon = ChevronDown
  readonly TrendingUpIcon = TrendingUp
  readonly ShoppingCartIcon = ShoppingCart
  readonly LandmarkIcon = Landmark
  readonly ChevronRightIcon = ChevronRight
  readonly BarChart3Icon = BarChart3
  readonly AwardIcon = Award
  readonly BellRingIcon = BellRing
  readonly TruckIcon = Truck
  readonly AlertTriangleIcon = AlertTriangle

  readonly periods: SalesPeriod[] = ['Weekly', 'Monthly', 'Yearly']
  readonly salesPeriod = signal<SalesPeriod>('Monthly')
  readonly kpiPeriod = signal<KpiPeriod>('This Month')
  readonly districtMetric = signal<DistrictMetric>('Orders')
  readonly hoveredPointIdx = signal<number | null>(null)

  readonly topThreeProducts = computed(() => this.portal.products().slice(0, 3))
  readonly currentSeries = computed(() => SALES_SERIES[this.salesPeriod()])
  readonly currentDistricts = computed(() => DISTRICT_DATA[this.districtMetric()])

  readonly kpiSalesAmount = computed(() => {
    switch (this.kpiPeriod()) {
      case 'This Week': return 64850
      case 'This Year': return 2480500
      default: return 253262
    }
  })

  readonly chartPoints = computed<ChartPoint[]>(() => {
    const pts = this.currentSeries().points
    const maxVal = Math.max(...pts.map(p => p.value))
    const minVal = Math.min(...pts.map(p => p.value)) * 0.75
    const span = Math.max(1, maxVal - minVal)
    return pts.map((p, i) => ({
      ...p,
      x: 72 + i * 100,
      y: Math.round(140 - ((p.value - minVal) / span) * 100),
    }))
  })

  readonly activePointIdx = computed(() => {
    const hovered = this.hoveredPointIdx()
    return hovered !== null ? hovered : this.chartPoints().length - 1
  })

  readonly activePoint = computed(() => this.chartPoints()[this.activePointIdx()] ?? null)

  readonly chartLinePath = computed(() => {
    const pts = this.chartPoints()
    if (!pts.length) return ''
    let d = `M ${pts[0].x} ${pts[0].y}`
    for (let i = 1; i < pts.length; i++) {
      const prev = pts[i - 1]
      const curr = pts[i]
      const cx = (prev.x + curr.x) / 2
      d += ` C ${cx} ${prev.y}, ${cx} ${curr.y}, ${curr.x} ${curr.y}`
    }
    return d
  })

  readonly chartAreaPath = computed(() => {
    const pts = this.chartPoints()
    const line = this.chartLinePath()
    if (!pts.length || !line) return ''
    return `${line} L ${pts[pts.length - 1].x} 152 L ${pts[0].x} 152 Z`
  })

  cycleKpiPeriod(): void {
    const order: KpiPeriod[] = ['This Month', 'This Week', 'This Year']
    const next = order[(order.indexOf(this.kpiPeriod()) + 1) % order.length]
    this.kpiPeriod.set(next)
  }
}
