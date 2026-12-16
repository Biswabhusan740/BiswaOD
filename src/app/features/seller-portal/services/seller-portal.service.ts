import { Injectable, computed, signal } from '@angular/core';

export type PortalLanguage = 'en' | 'or';

export type ProductLifecycleStatus =
  | 'draft'
  | 'submitted'
  | 'under_review'
  | 'approved'
  | 'published'
  | 'changes_requested';

export type OrderStatus =
  | 'new'
  | 'confirmed'
  | 'packed'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'returned';

export type PaymentTab =
  | 'overview'
  | 'transactions'
  | 'settlements'
  | 'invoices'
  | 'statements';

export interface PortalSellerProfile {
  sellerId: string;
  applicationRef: string;
  name: string;
  businessName: string;
  category: string;
  district: string;
  state: string;
  phone: string;
  email: string;
  giTagStatus: 'Verified GI Artisan' | 'Pending GI Verification';
  bankLast4: string;
  upiId: string;
  gstNumber: string;
  accountActivated: boolean;
  agreementAccepted: boolean;
  rating: number;
  totalReviews: number;
}

export interface ProductVariant {
  id: string;
  label: string;
  sku: string;
  price: number;
  mrp: number;
  stock: number;
}

export interface PortalProduct {
  id: string;
  sku: string;
  title: string;
  category: string;
  subCategory: string;
  district: string;
  price: number;
  mrp: number;
  stock: number;
  lowStockThreshold: number;
  status: ProductLifecycleStatus;
  image: string;
  description: string;
  craftStory: string;
  material: string;
  dimensions: string;
  weightGrams: number;
  giTagged: boolean;
  collections: string[];
  budgetTier: 'Under ₹199' | 'Under ₹499' | 'Under ₹999' | 'Premium';
  festivalTag?: string;
  unitsSold: number;
  revenue: number;
  rating: number;
  reviewCount: number;
  variants: ProductVariant[];
  updatedAt: string;
  reviewRemark?: string;
}

export interface PortalOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  customerCity: string;
  customerDistrict: string;
  productId: string;
  productTitle: string;
  productImage: string;
  quantity: number;
  amount: number;
  status: OrderStatus;
  orderedAt: string;
  dispatchBy: string;
  trackingId?: string;
  paymentMode: 'UPI' | 'Card' | 'NetBanking' | 'COD';
}

export interface PortalTransaction {
  id: string;
  date: string;
  orderNumber: string;
  type: 'Order Credit' | 'Platform Fee' | 'Settlement Payout' | 'Refund';
  amount: number;
  status: 'Settled' | 'Pending' | 'Processing';
  utr?: string;
}

export interface PortalScheme {
  id: string;
  title: string;
  department: string;
  benefit: string;
  eligibility: string;
  deadline: string;
  applied: boolean;
  tag: 'Grant' | 'Subsidy' | 'Exhibition' | 'Credit';
}

export interface PortalTrainingModule {
  id: string;
  title: string;
  duration: string;
  level: 'Beginner' | 'Intermediate';
  category: string;
  completed: boolean;
  summary: string;
}

export interface PortalNotification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  category: 'Order' | 'Catalogue' | 'Payment' | 'Application' | 'Scheme';
  route?: string;
}

export interface PortalSupportTicket {
  id: string;
  subject: string;
  category: string;
  status: 'Open' | 'In Progress' | 'Resolved';
  createdAt: string;
  lastReply: string;
}

const INITIAL_PROFILE: PortalSellerProfile = {
  sellerId: 'ODOP-SLR-000124',
  applicationRef: 'ODOP-360194',
  name: 'Rashmita Nayak',
  businessName: 'Utkal Heritage Crafts',
  category: 'Artisan',
  district: 'Puri',
  state: 'Odisha',
  phone: '+91 98610 43219',
  email: 'rashmita.nayak@utkalcrafts.in',
  giTagStatus: 'Verified GI Artisan',
  bankLast4: '4821',
  upiId: 'utkalcrafts@okaxis',
  gstNumber: '21AABCU9603R1ZM',
  accountActivated: true,
  agreementAccepted: true,
  rating: 4.8,
  totalReviews: 142,
};

const INITIAL_PRODUCTS: PortalProduct[] = [
  {
    id: 'prd-001',
    sku: 'ODP-PAT-101',
    title: 'Jagannath Trio Pattachitra Scroll (Framed)',
    category: 'Pattachitra & Painting',
    subCategory: 'Traditional Scroll',
    district: 'Puri',
    price: 1850,
    mrp: 2200,
    stock: 14,
    lowStockThreshold: 5,
    status: 'published',
    image: '/images/pattachitra.webp',
    description: 'Hand-painted natural pigment Pattachitra on treated tussar cloth from Raghurajpur.',
    craftStory: 'Crafted over 12 days using conch-shell white, lampblack, and stone colours.',
    material: 'Tussar Silk & Natural Mineral Pigments',
    dimensions: '18 × 14 inches',
    weightGrams: 620,
    giTagged: true,
    collections: ['Festive Gifting', 'Temple Heritage'],
    budgetTier: 'Premium',
    festivalTag: 'Rath Yatra Special',
    unitsSold: 64,
    revenue: 118400,
    rating: 4.9,
    reviewCount: 48,
    variants: [
      { id: 'v-1', label: '18 × 14 in (Teak Frame)', sku: 'ODP-PAT-101-A', price: 1850, mrp: 2200, stock: 9 },
      { id: 'v-2', label: '24 × 18 in (Gallery Frame)', sku: 'ODP-PAT-101-B', price: 2950, mrp: 3400, stock: 5 },
    ],
    updatedAt: '2 hours ago',
  },
  {
    id: 'prd-002',
    sku: 'ODP-SAM-204',
    title: 'Sambalpuri Ikat Cotton Dupatta (Pasapalli)',
    category: 'Handloom & Textiles',
    subCategory: 'Dupatta & Stole',
    district: 'Sambalpur',
    price: 890,
    mrp: 1150,
    stock: 4,
    lowStockThreshold: 6,
    status: 'published',
    image: '/images/ikat.webp',
    description: 'Authentic double-ikat Pasapalli border cotton dupatta woven on pitloom.',
    craftStory: 'Tie-dyed yarn motifs inspired by traditional Odia temple chessboards.',
    material: '100% Combed Handloom Cotton',
    dimensions: '2.4 × 0.9 meters',
    weightGrams: 240,
    giTagged: true,
    collections: ['Under ₹999', 'Handloom Pride'],
    budgetTier: 'Under ₹999',
    unitsSold: 92,
    revenue: 81880,
    rating: 4.8,
    reviewCount: 61,
    variants: [
      { id: 'v-3', label: 'Crimson & Ivory', sku: 'ODP-SAM-204-R', price: 890, mrp: 1150, stock: 4 },
    ],
    updatedAt: 'Yesterday',
  },
  {
    id: 'prd-003',
    sku: 'ODP-TER-309',
    title: 'Puri Terracotta Diya & Incense Holder Set',
    category: 'Terracotta & Pottery',
    subCategory: 'Home Decor',
    district: 'Puri',
    price: 449,
    mrp: 599,
    stock: 32,
    lowStockThreshold: 8,
    status: 'published',
    image: '/images/artisan-stage-creation.jpg',
    description: 'Hand-thrown terracotta diya set with white rice-paste motif detailing.',
    craftStory: 'Kiln-fired by coastal potters using river-bed clay.',
    material: 'Natural River Clay',
    dimensions: 'Set of 4 (4 in diameter)',
    weightGrams: 480,
    giTagged: false,
    collections: ['Under ₹499', 'Festive Gifting'],
    budgetTier: 'Under ₹499',
    festivalTag: 'Diwali & Kartika',
    unitsSold: 118,
    revenue: 52982,
    rating: 4.7,
    reviewCount: 33,
    variants: [],
    updatedAt: '3 days ago',
  },
  {
    id: 'prd-004',
    sku: 'ODP-DHK-412',
    title: 'Dhokra Brass Tribal Musician Pair',
    category: 'Dhokra & Metal Craft',
    subCategory: 'Sculptures',
    district: 'Dhenkanal',
    price: 1490,
    mrp: 1790,
    stock: 7,
    lowStockThreshold: 4,
    status: 'under_review',
    image: '/images/artisan-stage-weaving.jpg',
    description: 'Lost-wax cast brass figurines depicting traditional folk musicians.',
    craftStory: 'Each piece is individually sculpted in beeswax and cast in bell metal.',
    material: 'Bell Metal (Brass Alloy)',
    dimensions: '7.5 inches height',
    weightGrams: 780,
    giTagged: true,
    collections: ['Collector Editions'],
    budgetTier: 'Premium',
    unitsSold: 0,
    revenue: 0,
    rating: 0,
    reviewCount: 0,
    variants: [],
    updatedAt: 'Today, 10:15 AM',
  },
  {
    id: 'prd-005',
    sku: 'ODP-KND-501',
    title: 'Konark Stone-Carved Tea Coaster (Single)',
    category: 'Stone & Wood Carving',
    subCategory: 'Tableware',
    district: 'Puri',
    price: 179,
    mrp: 249,
    stock: 0,
    lowStockThreshold: 10,
    status: 'draft',
    image: '/images/artisan-chariot-wheel.webp',
    description: 'Hand-carved soapstone coaster featuring the Konark Chakra motif.',
    craftStory: 'Carved by heritage stone artisans in Puri.',
    material: 'Soft Soapstone',
    dimensions: '4 × 4 inches',
    weightGrams: 190,
    giTagged: false,
    collections: ['Under ₹199'],
    budgetTier: 'Under ₹199',
    unitsSold: 0,
    revenue: 0,
    rating: 0,
    reviewCount: 0,
    variants: [],
    updatedAt: 'Just now',
  },
];

const INITIAL_ORDERS: PortalOrder[] = [
  {
    id: 'ord-101',
    orderNumber: 'ODP-2026-88412',
    customerName: 'Ananya Mohanty',
    customerCity: 'Bhubaneswar',
    customerDistrict: 'Khordha',
    productId: 'prd-001',
    productTitle: 'Jagannath Trio Pattachitra Scroll (Framed)',
    productImage: '/images/pattachitra.webp',
    quantity: 1,
    amount: 1850,
    status: 'new',
    orderedAt: 'Today, 09:42 AM',
    dispatchBy: 'Tomorrow, 06:00 PM',
    paymentMode: 'UPI',
  },
  {
    id: 'ord-102',
    orderNumber: 'ODP-2026-88395',
    customerName: 'Subham Panda',
    customerCity: 'Cuttack',
    customerDistrict: 'Cuttack',
    productId: 'prd-002',
    productTitle: 'Sambalpuri Ikat Cotton Dupatta (Pasapalli)',
    productImage: '/images/ikat.webp',
    quantity: 2,
    amount: 1780,
    status: 'packed',
    orderedAt: 'Yesterday, 04:18 PM',
    dispatchBy: 'Today, 05:00 PM',
    trackingId: 'ODP-TRK-77219',
    paymentMode: 'Card',
  },
  {
    id: 'ord-103',
    orderNumber: 'ODP-2026-88340',
    customerName: 'Meera Iyer',
    customerCity: 'Bengaluru',
    customerDistrict: 'Bengaluru Urban',
    productId: 'prd-003',
    productTitle: 'Puri Terracotta Diya & Incense Holder Set',
    productImage: '/images/terracotta.webp',
    quantity: 3,
    amount: 1347,
    status: 'shipped',
    orderedAt: '12 Dec 2026',
    dispatchBy: '13 Dec 2026',
    trackingId: 'ODP-TRK-76904',
    paymentMode: 'UPI',
  },
  {
    id: 'ord-104',
    orderNumber: 'ODP-2026-88288',
    customerName: 'Debashis Swain',
    customerCity: 'Rourkela',
    customerDistrict: 'Sundargarh',
    productId: 'prd-001',
    productTitle: 'Jagannath Trio Pattachitra Scroll (Framed)',
    productImage: '/images/pattachitra.webp',
    quantity: 1,
    amount: 1850,
    status: 'delivered',
    orderedAt: '09 Dec 2026',
    dispatchBy: '10 Dec 2026',
    trackingId: 'ODP-TRK-76112',
    paymentMode: 'NetBanking',
  },
];

const INITIAL_TRANSACTIONS: PortalTransaction[] = [
  {
    id: 'txn-1',
    date: '14 Dec 2026',
    orderNumber: 'ODP-2026-88288',
    type: 'Order Credit',
    amount: 1850,
    status: 'Settled',
    utr: 'AXIS26121490821',
  },
  {
    id: 'txn-2',
    date: '14 Dec 2026',
    orderNumber: 'ODP-2026-88288',
    type: 'Platform Fee',
    amount: -92,
    status: 'Settled',
  },
  {
    id: 'txn-3',
    date: '13 Dec 2026',
    orderNumber: 'ODP-2026-88340',
    type: 'Order Credit',
    amount: 1347,
    status: 'Processing',
  },
  {
    id: 'txn-4',
    date: '10 Dec 2026',
    orderNumber: 'SETTLE-DEC-01',
    type: 'Settlement Payout',
    amount: 14280,
    status: 'Settled',
    utr: 'AXIS26121044190',
  },
];

const INITIAL_SCHEMES: PortalScheme[] = [
  {
    id: 'sch-1',
    title: 'PM Vishwakarma Artisan Toolkit & Credit Support',
    department: 'Ministry of MSME & Govt. of Odisha',
    benefit: '₹15,000 Toolkit Grant + Collateral-free Credit up to ₹3 Lakh at 5%',
    eligibility: 'Registered Artisans & Craftsmen',
    deadline: '31 Mar 2027',
    applied: true,
    tag: 'Credit',
  },
  {
    id: 'sch-2',
    title: 'Odisha State Handicrafts Exhibition Grant (Toshali)',
    department: 'Handlooms, Textiles & Handicrafts Dept.',
    benefit: '100% Stall Subsidy + Travel Allowance for National Craft Melas',
    eligibility: 'GI-Tagged & Verified ODOP Sellers',
    deadline: '15 Jan 2027',
    applied: false,
    tag: 'Exhibition',
  },
  {
    id: 'sch-3',
    title: 'ODOP Packaging & Branding Assistance',
    department: 'Directorate of Industries, Odisha',
    benefit: 'Up to ₹50,000 reimbursement for eco-friendly craft packaging',
    eligibility: 'Active ODOP Sellers with 5+ Listed Products',
    deadline: '28 Feb 2027',
    applied: false,
    tag: 'Subsidy',
  },
];

const INITIAL_TRAINING: PortalTrainingModule[] = [
  {
    id: 'trn-1',
    title: 'Photographing Handcrafts with Natural Daylight',
    duration: '8 mins',
    level: 'Beginner',
    category: 'Catalogue Quality',
    completed: true,
    summary: 'Learn how to capture crisp, true-to-colour photos of Pattachitra and textiles using a smartphone.',
  },
  {
    id: 'trn-2',
    title: 'Safe Packaging for Fragile Terracotta & Brass',
    duration: '12 mins',
    level: 'Beginner',
    category: 'Fulfilment',
    completed: false,
    summary: 'Step-by-step honeycomb and corrugated box packing to eliminate transit damage.',
  },
  {
    id: 'trn-3',
    title: 'Pricing Your Craft for National & Export Buyers',
    duration: '15 mins',
    level: 'Intermediate',
    category: 'Business Growth',
    completed: false,
    summary: 'Calculate material cost, artisan hours, GST, and shipping without underpricing your work.',
  },
];

const INITIAL_NOTIFICATIONS: PortalNotification[] = [
  {
    id: 'ntf-1',
    title: 'New Order Received · ODP-2026-88412',
    message: 'Ananya Mohanty (Bhubaneswar) ordered 1 × Jagannath Trio Pattachitra Scroll.',
    time: '12 mins ago',
    read: false,
    category: 'Order',
    route: '/seller/orders',
  },
  {
    id: 'ntf-2',
    title: 'Low Stock Alert · Sambalpuri Ikat Dupatta',
    message: 'Only 4 units remaining. Restock soon to keep your listing active.',
    time: '2 hours ago',
    read: false,
    category: 'Catalogue',
    route: '/seller/inventory',
  },
  {
    id: 'ntf-3',
    title: 'Settlement Credited · ₹14,280',
    message: 'Payout settled to Bank Account ending in 4821 (UTR: AXIS26121044190).',
    time: 'Yesterday',
    read: true,
    category: 'Payment',
    route: '/seller/payments',
  },
];

const INITIAL_TICKETS: PortalSupportTicket[] = [
  {
    id: 'TKT-4091',
    subject: 'GI Tag certificate verification for Dhokra Musicians',
    category: 'Catalogue Review',
    status: 'In Progress',
    createdAt: '13 Dec 2026',
    lastReply: 'Our Puri district nodal officer has verified your artisan ID.',
  },
];

@Injectable({ providedIn: 'root' })
export class SellerPortalService {
  readonly language = signal<PortalLanguage>('en');
  readonly profile = signal<PortalSellerProfile>(INITIAL_PROFILE);
  readonly products = signal<PortalProduct[]>(INITIAL_PRODUCTS);
  readonly orders = signal<PortalOrder[]>(INITIAL_ORDERS);
  readonly transactions = signal<PortalTransaction[]>(INITIAL_TRANSACTIONS);
  readonly schemes = signal<PortalScheme[]>(INITIAL_SCHEMES);
  readonly training = signal<PortalTrainingModule[]>(INITIAL_TRAINING);
  readonly notifications = signal<PortalNotification[]>(INITIAL_NOTIFICATIONS);
  readonly tickets = signal<PortalSupportTicket[]>(INITIAL_TICKETS);

  readonly unreadNotificationCount = computed(
    () => this.notifications().filter((n) => !n.read).length
  );

  readonly totalRevenue = computed(() =>
    this.products().reduce((sum, p) => sum + p.revenue, 0)
  );

  readonly totalUnitsSold = computed(() =>
    this.products().reduce((sum, p) => sum + p.unitsSold, 0)
  );

  readonly activeProductCount = computed(
    () => this.products().filter((p) => p.status === 'published').length
  );

  readonly pendingOrdersCount = computed(
    () => this.orders().filter((o) => o.status === 'new' || o.status === 'confirmed').length
  );

  readonly lowStockProducts = computed(() =>
    this.products().filter((p) => p.stock <= p.lowStockThreshold && p.status === 'published')
  );

  readonly pendingSettlementAmount = computed(() =>
    this.transactions()
      .filter((t) => t.status !== 'Settled' && t.amount > 0)
      .reduce((sum, t) => sum + t.amount, 0)
  );

  readonly settledPayoutTotal = computed(() =>
    this.transactions()
      .filter((t) => t.type === 'Settlement Payout' && t.status === 'Settled')
      .reduce((sum, t) => sum + t.amount, 0)
  );

  setLanguage(lang: PortalLanguage): void {
    this.language.set(lang);
  }

  activateSellerAccount(): void {
    this.profile.update((p) => ({
      ...p,
      accountActivated: true,
      agreementAccepted: true,
    }));
  }

  updateProfile(patch: Partial<PortalSellerProfile>): void {
    this.profile.update((p) => ({ ...p, ...patch }));
  }

  addProduct(product: Omit<PortalProduct, 'id' | 'unitsSold' | 'revenue' | 'rating' | 'reviewCount' | 'updatedAt'>): PortalProduct {
    const created: PortalProduct = {
      ...product,
      id: `prd-${Date.now()}`,
      unitsSold: 0,
      revenue: 0,
      rating: 0,
      reviewCount: 0,
      updatedAt: 'Just now',
    };
    this.products.update((list) => [created, ...list]);
    return created;
  }

  updateProduct(id: string, patch: Partial<PortalProduct>): void {
    this.products.update((list) =>
      list.map((p) => (p.id === id ? { ...p, ...patch, updatedAt: 'Just now' } : p))
    );
  }

  submitProductForReview(id: string): void {
    this.updateProduct(id, { status: 'under_review' });
  }

  approveAndPublishProduct(id: string): void {
    this.updateProduct(id, { status: 'published' });
  }

  adjustStock(id: string, delta: number): void {
    this.products.update((list) =>
      list.map((p) =>
        p.id === id ? { ...p, stock: Math.max(0, p.stock + delta), updatedAt: 'Just now' } : p
      )
    );
  }

  updateOrderStatus(orderId: string, status: OrderStatus): void {
    this.orders.update((list) =>
      list.map((o) =>
        o.id === orderId
          ? {
              ...o,
              status,
              trackingId: o.trackingId || (status === 'packed' || status === 'shipped' ? `ODP-TRK-${Math.floor(70000 + Math.random() * 9999)}` : undefined),
            }
          : o
      )
    );
  }

  toggleCollectionForProduct(productId: string, collectionName: string): void {
    this.products.update((list) =>
      list.map((p) => {
        if (p.id !== productId) return p;
        const exists = p.collections.includes(collectionName);
        return {
          ...p,
          collections: exists
            ? p.collections.filter((c) => c !== collectionName)
            : [...p.collections, collectionName],
          updatedAt: 'Just now',
        };
      })
    );
  }

  applyToScheme(schemeId: string): void {
    this.schemes.update((list) =>
      list.map((s) => (s.id === schemeId ? { ...s, applied: true } : s))
    );
  }

  toggleTrainingComplete(moduleId: string): void {
    this.training.update((list) =>
      list.map((m) => (m.id === moduleId ? { ...m, completed: !m.completed } : m))
    );
  }

  markNotificationRead(id: string): void {
    this.notifications.update((list) =>
      list.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  }

  markAllNotificationsRead(): void {
    this.notifications.update((list) => list.map((n) => ({ ...n, read: true })));
  }

  createSupportTicket(subject: string, category: string): void {
    const ticket: PortalSupportTicket = {
      id: `TKT-${Math.floor(4100 + Math.random() * 899)}`,
      subject,
      category,
      status: 'Open',
      createdAt: 'Just now',
      lastReply: 'Ticket assigned to Puri District Seller Support Desk.',
    };
    this.tickets.update((list) => [ticket, ...list]);
  }
}
