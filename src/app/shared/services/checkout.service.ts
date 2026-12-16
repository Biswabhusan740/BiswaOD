import { Injectable, signal } from '@angular/core'

export interface CheckoutAddress {
  id: string
  name: string
  tag: 'HOME' | 'WORK' | 'OTHER'
  line: string
  street?: string
  city: string
  district?: string
  state: string
  pin: string
  phone: string
  landmark?: string
  isDefault?: boolean
}

export interface CheckoutItem {
  id: string
  slug: string
  title: string
  sellerName: string
  image: string
  price: number
  originalPrice: number
  rating: number
  reviewCount: number
  material: string
  qty: number
}

export interface PlacedOrder {
  orderId: string
  item: CheckoutItem
  address: CheckoutAddress
  paymentMethod: string
  totalAmount: number
  placedAt: string
  expectedDelivery: string
  status: 'Confirmed'
}

@Injectable({ providedIn: 'root' })
export class CheckoutService {
  readonly item = signal<CheckoutItem>({
    id: 'sambalpuri-pasapalli-1',
    slug: 'sambalpuri-pasapalli-ikat-silk-saree',
    title: 'Sambalpuri Pasapalli Ikat Silk Saree',
    sellerName: 'Utkal Heritage Crafts',
    image: '/images/ikat.webp',
    price: 4850,
    originalPrice: 5400,
    rating: 4.9,
    reviewCount: 142,
    material: 'Pure Silk',
    qty: 1,
  })

  readonly addresses = signal<CheckoutAddress[]>([
    {
      id: 'addr-1',
      name: 'Biswabhusan',
      tag: 'HOME',
      line: 'Samantarapur, Old Station Road, Qr No 2RA/1',
      city: 'Bhubaneswar',
      state: 'Odisha',
      pin: '751002',
      phone: '9658288769',
    },
  ])

  readonly selectedAddressId = signal('addr-1')
  readonly orders = signal<PlacedOrder[]>([])

  startCheckout(item: CheckoutItem): void {
    this.item.set(item)
  }

  addAddress(addr: Omit<CheckoutAddress, 'id'>): void {
    const id = 'addr-' + Date.now()
    this.addresses.update(list => [...list, { ...addr, id }])
    this.selectedAddressId.set(id)
  }

  updateAddress(id: string, addr: Omit<CheckoutAddress, 'id'>): void {
    this.addresses.update(list => list.map(a => (a.id === id ? { ...addr, id } : a)))
  }

  deleteAddress(id: string): void {
    this.addresses.update(list => list.filter(a => a.id !== id))
    if (this.selectedAddressId() === id) {
      const remaining = this.addresses()
      this.selectedAddressId.set(remaining.length ? remaining[0].id : '')
    }
  }

  placeOrder(paymentMethod: string): PlacedOrder {
    const currentItem = this.item()
    const currentAddress =
      this.addresses().find(a => a.id === this.selectedAddressId()) ?? this.addresses()[0]
    const order: PlacedOrder = {
      orderId: 'ODOP-20261216-' + Math.floor(10000 + Math.random() * 90000),
      item: { ...currentItem },
      address: { ...currentAddress },
      paymentMethod,
      totalAmount: currentItem.price * currentItem.qty,
      placedAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      expectedDelivery: '20 – 22 December 2026',
      status: 'Confirmed',
    }
    this.orders.update(list => [order, ...list])
    return order
  }
}
