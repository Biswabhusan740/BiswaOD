import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core'
import { ActivatedRoute, RouterLink } from '@angular/router'
import { ArrowLeft, Award, CheckCircle2, LucideAngularModule, Mail, MapPin, Package, Send } from 'lucide-angular'
import { DIRECTORY_PROFILES } from '../seller/models/stakeholder.data'

@Component({
  selector: 'odop-stakeholder-profile',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, LucideAngularModule],
  template: `
    <main class="sd-page">
      <div class="sd-container sd-profile-wrap">
        <a class="sd-back-link" routerLink="/directory">
          <lucide-icon [img]="ArrowLeft" [size]="16" aria-hidden="true" />
          <span>Back to Stakeholder Directory</span>
        </a>

        @if (profile(); as p) {
          <div class="sd-profile-grid">
            <div class="sd-profile-main">
              <div class="sd-profile-hero">
                <img [src]="p.image" [alt]="p.name" />
                <div>
                  <span class="sd-status-badge" [class.is-verified]="p.status === 'Verified'">
                    <lucide-icon [img]="CheckCircle2" [size]="13" aria-hidden="true" />
                    {{ p.status }}
                  </span>
                  <h1>{{ p.name }}</h1>
                  <p class="sd-card-biz">{{ p.businessName }}</p>
                  <p class="sd-card-meta">
                    <lucide-icon [img]="MapPin" [size]="15" aria-hidden="true" />
                    <span>{{ p.district }}, Odisha • {{ p.category.toUpperCase() }}</span>
                  </p>
                </div>
              </div>

              <section class="sd-profile-section">
                <h2>About</h2>
                <p>{{ p.description }}</p>
              </section>

              <section class="sd-profile-section">
                <h2><lucide-icon [img]="Package" [size]="18" aria-hidden="true" /> {{ p.productsLabel }}</h2>
                <div class="sd-chip-list">
                  @for (prod of p.products; track prod) {
                    <span class="sd-chip">{{ prod }}</span>
                  }
                </div>
              </section>

              @if (p.certifications.length) {
                <section class="sd-profile-section">
                  <h2><lucide-icon [img]="Award" [size]="18" aria-hidden="true" /> Certifications</h2>
                  <div class="sd-chip-list">
                    @for (cert of p.certifications; track cert) {
                      <span class="sd-chip sd-chip--gold">{{ cert }}</span>
                    }
                  </div>
                </section>
              }
            </div>

            <aside class="sd-enquiry-card" aria-label="Contact and enquiry">
              <h2><lucide-icon [img]="Mail" [size]="18" aria-hidden="true" /> Send an Enquiry</h2>
              @if (!p.allowDirectContact) {
                <p class="sd-privacy-note">
                  Direct contact details are restricted by this stakeholder's privacy settings. Use the enquiry form below.
                </p>
              }

              @if (enquirySent()) {
                <div class="sd-enquiry-success" role="status">
                  <lucide-icon [img]="CheckCircle2" [size]="28" aria-hidden="true" />
                  <p>Your enquiry has been recorded for <strong>{{ p.businessName }}</strong>.</p>
                </div>
              } @else {
                <form class="sd-enquiry-form" (submit)="submitEnquiry($event)" novalidate>
                  <input
                    type="text"
                    placeholder="Your name"
                    aria-label="Your name"
                    [value]="senderName()"
                    (input)="senderName.set($any($event.target).value)"
                    required
                  />
                  <input
                    type="text"
                    placeholder="Email or mobile number"
                    aria-label="Email or mobile number"
                    [value]="senderContact()"
                    (input)="senderContact.set($any($event.target).value)"
                    required
                  />
                  <textarea
                    rows="3"
                    placeholder="Message or product enquiry..."
                    aria-label="Enquiry message"
                    [value]="message()"
                    (input)="message.set($any($event.target).value)"
                    required
                  ></textarea>
                  <button type="submit" class="sd-submit-btn">
                    <lucide-icon [img]="Send" [size]="16" aria-hidden="true" />
                    <span>Submit Enquiry</span>
                  </button>
                </form>
              }
            </aside>
          </div>
        } @else {
          <div class="sd-empty">
            <h2>Profile not found</h2>
            <a class="sd-clear-btn" routerLink="/directory">Return to Directory</a>
          </div>
        }
      </div>
    </main>
  `,
})
export class StakeholderProfileComponent {
  private readonly route = inject(ActivatedRoute)

  readonly ArrowLeft = ArrowLeft
  readonly Award = Award
  readonly CheckCircle2 = CheckCircle2
  readonly Mail = Mail
  readonly MapPin = MapPin
  readonly Package = Package
  readonly Send = Send

  readonly profile = computed(() => {
    const id = this.route.snapshot.paramMap.get('id')
    return DIRECTORY_PROFILES.find((p) => p.id === id) ?? null
  })

  readonly senderName = signal('')
  readonly senderContact = signal('')
  readonly message = signal('')
  readonly enquirySent = signal(false)

  submitEnquiry(event: Event): void {
    event.preventDefault()
    if (!this.senderName().trim() || !this.senderContact().trim() || !this.message().trim()) return
    this.enquirySent.set(true)
  }
}
