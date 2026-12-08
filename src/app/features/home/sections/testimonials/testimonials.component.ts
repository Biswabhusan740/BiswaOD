import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core'
import { ChevronLeft, ChevronRight, LucideAngularModule, Star } from 'lucide-angular'
import { CUSTOMER_TESTIMONIALS } from '../../../../core/data/home.data'
import { SectionHeadingComponent } from '../../../../shared/components/section-heading/section-heading.component'

@Component({
  selector: 'odop-testimonials',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SectionHeadingComponent, LucideAngularModule],
  template: `
    @if (reviews.length > 0) {
      <section class="odop-section odop-container" id="testimonials" aria-labelledby="testimonials-heading">
        <odop-section-heading
          headingId="testimonials-heading"
          title="Treasured by"
          accent="Our Customers."
          [centered]="true"
        />

        <div class="odop-testimonial-stage" aria-live="polite">
          @if (activeReview(); as review) {
            <blockquote class="odop-testimonial-quote">
              <div class="odop-testimonial-stars" [attr.aria-label]="review.rating + ' out of 5 stars'">
                @for (n of [1, 2, 3, 4, 5]; track n) {
                  <lucide-icon [img]="Star" [size]="15" [strokeWidth]="1.75" aria-hidden="true" />
                }
              </div>
              <p>“{{ review.reviewText }}”</p>
              <footer>
                <strong>{{ review.customerName }}</strong>
                <span>{{ review.productPurchased }}</span>
              </footer>
            </blockquote>
          }

          @if (reviews.length > 1) {
            <div class="odop-testimonial-controls">
              <button type="button" aria-label="Previous review" (click)="step(-1)">
                <lucide-icon [img]="ChevronLeft" [size]="18" [strokeWidth]="1.75" aria-hidden="true" />
              </button>
              <button type="button" aria-label="Next review" (click)="step(1)">
                <lucide-icon [img]="ChevronRight" [size]="18" [strokeWidth]="1.75" aria-hidden="true" />
              </button>
            </div>
          }
        </div>
      </section>
    }
  `,
})
export class TestimonialsComponent {
  readonly reviews = CUSTOMER_TESTIMONIALS
  readonly Star = Star
  readonly ChevronLeft = ChevronLeft
  readonly ChevronRight = ChevronRight
  readonly index = signal(0)
  readonly activeReview = computed(() => this.reviews[this.index()])

  step(delta: number) {
    if (!this.reviews.length) return
    this.index.update(i => (i + delta + this.reviews.length) % this.reviews.length)
  }
}
