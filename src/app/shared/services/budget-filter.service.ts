import { Injectable, signal } from '@angular/core'

@Injectable({ providedIn: 'root' })
export class BudgetFilterService {
  readonly maxPrice = signal<number | null>(null)

  setMaxPrice(maxPrice: number): void {
    this.maxPrice.set(maxPrice)
  }

  clear(): void {
    this.maxPrice.set(null)
  }
}
