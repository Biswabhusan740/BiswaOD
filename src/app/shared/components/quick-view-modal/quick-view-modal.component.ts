import { CurrencyPipe } from '@angular/common'
import {
  ChangeDetectionStrategy,
  Component,
  type ElementRef,
  EventEmitter,
  Output,
  ViewChild,
  signal,
} from '@angular/core'
import { LucideAngularModule, ShoppingBag, X } from 'lucide-angular'
import type { Product } from '../../../core/models/home.model'

@Component({
  selector: 'odop-quick-view-modal',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CurrencyPipe, LucideAngularModule],
  template: `
    <dialog
      #dialogEl
      class="odop-quick-view-dialog"
      aria-labelledby="quick-view-title"
      (close)="handleClose()"
    >
      <button
        type="button"
        class="qv-close"
        aria-label="Close quick view"
        autofocus
        (click)="dialogEl.close()"
      >
        <lucide-icon [img]="X" [size]="18" [strokeWidth]="1.75" aria-hidden="true" />
      </button>

      @if (product(); as item) {
        <div class="qv-grid">
          <div class="qv-media">
            <img [src]="item.image.src" [alt]="item.image.alt" [width]="item.image.width" [height]="item.image.height" />
          </div>
          <div class="qv-details">
            <p class="qv-origin">{{ item.district }} · {{ item.sellerName }}</p>
            <h2 id="quick-view-title">{{ item.title }}</h2>
            <p class="qv-price">
              <span>{{ item.price | currency:'INR':'symbol':'1.0-0' }}</span>
              @if (item.originalPrice) {
                <del>{{ item.originalPrice | currency:'INR':'symbol':'1.0-0' }}</del>
              }
            </p>
            <p class="qv-desc">{{ item.description }}</p>
            <p class="qv-status">{{ item.inStock ? 'Available for dispatch' : 'Currently out of stock' }}</p>
            <button
              type="button"
              class="qv-bag-btn"
              [disabled]="!item.inStock"
              (click)="addToBag.emit(item); dialogEl.close()"
            >
              <lucide-icon [img]="ShoppingBag" [size]="16" [strokeWidth]="1.75" aria-hidden="true" />
              <span>Add to Bag</span>
            </button>
          </div>
        </div>
      }
    </dialog>
  `,
})
export class QuickViewModalComponent {
  @Output() readonly addToBag = new EventEmitter<Product>()
  @ViewChild('dialogEl', { static: true }) private dialogRef!: ElementRef<HTMLDialogElement>

  readonly X = X
  readonly ShoppingBag = ShoppingBag
  readonly product = signal<Product | null>(null)
  private returnFocus: HTMLElement | null = null

  open(product: Product, event?: Event) {
    this.returnFocus = (event?.currentTarget as HTMLElement | null) ?? null
    this.product.set(product)
    this.dialogRef.nativeElement.showModal()
  }

  handleClose() {
    this.product.set(null)
    this.returnFocus?.focus()
    this.returnFocus = null
  }
}
