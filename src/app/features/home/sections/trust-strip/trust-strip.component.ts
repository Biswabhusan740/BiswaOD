import { ChangeDetectionStrategy, Component } from '@angular/core'
import { BookOpen, LucideAngularModule, MapPin, Store } from 'lucide-angular'

@Component({
  selector: 'odop-trust-strip',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideAngularModule],
  template: `
    <section class="odop-trust-strip" aria-label="ODOP marketplace highlights">
      <div class="odop-container odop-trust-strip-grid">
        <article>
          <lucide-icon [img]="MapPin" [size]="22" [strokeWidth]="1.6" aria-hidden="true" />
          <div>
            <h2>Rooted in Odisha</h2>
            <p>Discover regional crafts and the places they come from.</p>
          </div>
        </article>
        <article>
          <lucide-icon [img]="BookOpen" [size]="22" [strokeWidth]="1.6" aria-hidden="true" />
          <div>
            <h2>Stories Behind the Craft</h2>
            <p>Explore the traditions, techniques and people behind each craft.</p>
          </div>
        </article>
        <article>
          <lucide-icon [img]="Store" [size]="22" [strokeWidth]="1.6" aria-hidden="true" />
          <div>
            <h2>Made for Makers</h2>
            <p>Learn about seller onboarding and bringing your craft to ODOP.</p>
          </div>
        </article>
      </div>
    </section>
  `,
})
export class TrustStripComponent {
  readonly BookOpen = BookOpen
  readonly MapPin = MapPin
  readonly Store = Store
}
