import { Injectable, computed, signal } from '@angular/core'

export interface CartItem {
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
  deliveryText: string
  selected: boolean
}

@Injectable({ providedIn: 'root' })
export class CartService {
  readonly items = signal<CartItem[]>([])

  readonly totalCount = computed(() => this.items().reduce((sum, i) => sum + i.qty, 0))
  readonly selectedItems = computed(() => this.items().filter(i => i.selected))
  readonly allSelected = computed(() => this.items().length > 0 && this.items().every(i => i.selected))
  readonly totalMrp = computed(() => this.selectedItems().reduce((s, i) => s + i.originalPrice * i.qty, 0))
  readonly totalSelling = computed(() => this.selectedItems().reduce((s, i) => s + i.price * i.qty, 0))
  readonly totalDiscount = computed(() => Math.max(0, this.totalMrp() - this.totalSelling()))

  addToCart(item: Omit<CartItem, 'selected' | 'deliveryText'>): void {
    this.items.update(list => {
      const existing = list.find(i => i.id === item.id || i.slug === item.slug)
      if (existing) {
        return list.map(i =>
          i.id === existing.id ? { ...i, qty: i.qty + item.qty, selected: true } : i
        )
      }
      return [
        ...list,
        {
          ...item,
          deliveryText: 'Delivery by Dec 23, Wed',
          selected: true,
        },
      ]
    })
  }

  toggleSelectAll(): void {
    const next = !this.allSelected()
    this.items.update(list => list.map(i => ({ ...i, selected: next })))
  }

  toggleItem(id: string): void {
    this.items.update(list => list.map(i => (i.id === id ? { ...i, selected: !i.selected } : i)))
  }

  updateQty(id: string, delta: number): void {
    this.items.update(list =>
      list.map(i => (i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i))
    )
  }

  removeItem(id: string): void {
    this.items.update(list => list.filter(i => i.id !== id))
  }

  removeSelected(): void {
    this.items.update(list => list.filter(i => !i.selected))
  }
}
