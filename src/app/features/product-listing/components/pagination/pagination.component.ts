import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, computed, signal } from '@angular/core'
import { ChevronLeft, ChevronRight, LucideAngularModule } from 'lucide-angular'

@Component({
  selector: 'odop-plp-pagination',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideAngularModule],
  template: `
    @if (totalPages > 1) {
      <nav class="plp-pagination" aria-label="Product listing pages">
        <p class="plp-pagination-info" aria-live="polite">
          Showing {{ startItem }}–{{ endItem }} of {{ totalItems }} products
        </p>

        <div class="plp-pagination-controls">
          <!-- Prev -->
          <button
            type="button"
            class="plp-page-btn plp-page-prev"
            [disabled]="currentPage === 1"
            [attr.aria-disabled]="currentPage === 1"
            aria-label="Previous page"
            (click)="pageChange.emit(currentPage - 1)"
          >
            <lucide-icon [img]="ChevronLeft" [size]="17" [strokeWidth]="1.75" aria-hidden="true" />
            <span class="plp-pagination-prev-label">Prev</span>
          </button>

          <!-- Page numbers -->
          <div class="plp-page-numbers" role="group" aria-label="Page numbers">
            @for (page of visiblePages(); track page) {
              @if (page === -1) {
                <span class="plp-page-ellipsis" aria-hidden="true">…</span>
              } @else {
                <button
                  type="button"
                  class="plp-page-num"
                  [class.is-current]="page === currentPage"
                  [attr.aria-current]="page === currentPage ? 'page' : null"
                  [attr.aria-label]="'Page ' + page"
                  (click)="pageChange.emit(page)"
                >
                  {{ page }}
                </button>
              }
            }
          </div>

          <!-- Next -->
          <button
            type="button"
            class="plp-page-btn plp-page-next"
            [disabled]="currentPage === totalPages"
            [attr.aria-disabled]="currentPage === totalPages"
            aria-label="Next page"
            (click)="pageChange.emit(currentPage + 1)"
          >
            <span class="plp-pagination-next-label">Next</span>
            <lucide-icon [img]="ChevronRight" [size]="17" [strokeWidth]="1.75" aria-hidden="true" />
          </button>
        </div>
      </nav>
    }
  `,
})
export class PaginationComponent {
  @Input({ required: true }) currentPage!: number
  @Input({ required: true }) totalPages!: number
  @Input({ required: true }) totalItems!: number
  @Input() pageSize = 24
  @Output() readonly pageChange = new EventEmitter<number>()

  readonly ChevronLeft = ChevronLeft
  readonly ChevronRight = ChevronRight

  get startItem() { return (this.currentPage - 1) * this.pageSize + 1 }
  get endItem() { return Math.min(this.currentPage * this.pageSize, this.totalItems) }

  visiblePages(): number[] {
    const total = this.totalPages
    const current = this.currentPage
    if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)

    const pages: number[] = []
    // Always show 1
    pages.push(1)
    if (current > 3) pages.push(-1) // ellipsis

    const start = Math.max(2, current - 1)
    const end = Math.min(total - 1, current + 1)
    for (let i = start; i <= end; i++) pages.push(i)

    if (current < total - 2) pages.push(-1) // ellipsis
    pages.push(total)

    return pages
  }
}
