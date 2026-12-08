import { Injectable, signal } from '@angular/core'

@Injectable({ providedIn: 'root' })
export class RecentlyViewedService {
  private readonly viewedIds = signal<readonly string[]>([])
  readonly productIds = this.viewedIds.asReadonly()

  record(productId: string): void {
    this.viewedIds.update(ids => [productId, ...ids.filter(id => id !== productId)].slice(0, 8))
  }
}
