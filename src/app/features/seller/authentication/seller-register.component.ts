import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core'
import { Router, RouterLink } from '@angular/router'
import { ArrowRight, LucideAngularModule, Mail, Phone, User } from 'lucide-angular'
import { ContactMethod, SellerAuthService } from './seller-auth.service'

@Component({
  selector: 'odop-seller-register',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, LucideAngularModule],
  template: `
    <main class="seller-auth-page">
      <div class="auth-background" aria-hidden="true"></div>

      <div class="auth-shell auth-shell--register">
        <!-- Left 48%: Artisan & Entrepreneur Visual Storytelling -->
        <aside class="heritage-showcase heritage-showcase--register" aria-label="Odisha Artisans and Entrepreneurs">
          <img
            class="heritage-showcase__image"
            src="/images/seller-hero-artisans.jpg"
            alt="Odisha artisans and weavers showcasing traditional crafts"
            loading="eager"
          />
        </aside>

        <!-- Right 52%: Registration Panel -->
        <section class="auth-form-pane" aria-labelledby="seller-register-heading">
          <img
            class="heritage-watermark"
            src="/images/artisan-temple-sketch.webp"
            alt=""
            aria-hidden="true"
            loading="lazy"
          />

          <div class="auth-top-row">
            <a class="auth-logo" routerLink="/become-a-seller" aria-label="ODOP Odisha">
              <img src="/images/odop-logo.png" alt="ODOP Odisha — One District One Product" />
            </a>

            <div class="auth-lang-switch" role="group" aria-label="Language selector">
              <button
                type="button"
                [class.is-active]="auth.language() === 'en'"
                [attr.aria-pressed]="auth.language() === 'en'"
                (click)="auth.setLanguage('en')"
              >
                English
              </button>
              <button
                type="button"
                [class.is-active]="auth.language() === 'or'"
                [attr.aria-pressed]="auth.language() === 'or'"
                (click)="auth.setLanguage('or')"
              >
                ଓଡ଼ିଆ
              </button>
            </div>
          </div>

          <div class="auth-form-wrap auth-form-wrap--register">
            <h1 id="seller-register-heading" class="auth-heading">Begin your journey.</h1>
            <p class="auth-subheading">Create your ODOP seller account.</p>

            <form class="auth-form" (submit)="onSubmit($event)" novalidate>
              <div class="auth-field">
                <label for="sr-fullname">Full name</label>
                <div class="auth-input-box" [class.is-invalid]="submitted() && !nameValid()">
                  <lucide-icon [img]="User" [size]="18" [strokeWidth]="1.75" aria-hidden="true" />
                  <input
                    id="sr-fullname"
                    type="text"
                    [value]="fullName()"
                    (input)="fullName.set($any($event.target).value)"
                    placeholder="Individual seller or authorised representative"
                    autocomplete="name"
                  />
                </div>
                @if (submitted() && !nameValid()) {
                  <span class="auth-error" role="alert">Please enter your full name.</span>
                }
              </div>

              <div class="register-method-tabs" role="tablist" aria-label="Verification method">
                <button
                  type="button"
                  role="tab"
                  [class.is-active]="method() === 'mobile'"
                  [attr.aria-selected]="method() === 'mobile'"
                  (click)="setMethod('mobile')"
                >
                  <lucide-icon [img]="Phone" [size]="15" aria-hidden="true" />
                  <span>Mobile number</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  [class.is-active]="method() === 'email'"
                  [attr.aria-selected]="method() === 'email'"
                  (click)="setMethod('email')"
                >
                  <lucide-icon [img]="Mail" [size]="15" aria-hidden="true" />
                  <span>Email address</span>
                </button>
              </div>

              @if (method() === 'mobile') {
                <div class="auth-field">
                  <label for="sr-mobile">Mobile number</label>
                  <div class="auth-input-box auth-input-box--phone" [class.is-invalid]="submitted() && !mobileValid()">
                    <span class="auth-phone-prefix">+91</span>
                    <input
                      id="sr-mobile"
                      type="tel"
                      inputmode="numeric"
                      maxlength="10"
                      [value]="mobile()"
                      (input)="mobile.set($any($event.target).value)"
                      placeholder="10-digit mobile number"
                      autocomplete="tel-national"
                    />
                  </div>
                  @if (submitted() && !mobileValid()) {
                    <span class="auth-error" role="alert">Enter a valid 10-digit Indian mobile number.</span>
                  }
                </div>
              } @else {
                <div class="auth-field">
                  <label for="sr-email">Email address</label>
                  <div class="auth-input-box" [class.is-invalid]="submitted() && !emailValid()">
                    <lucide-icon [img]="Mail" [size]="18" [strokeWidth]="1.75" aria-hidden="true" />
                    <input
                      id="sr-email"
                      type="email"
                      [value]="email()"
                      (input)="email.set($any($event.target).value)"
                      placeholder="name@example.com"
                      autocomplete="email"
                    />
                  </div>
                  @if (submitted() && !emailValid()) {
                    <span class="auth-error" role="alert">Enter a valid email address.</span>
                  }
                </div>
              }

              <label class="auth-remember auth-remember--consent">
                <input
                  type="checkbox"
                  [checked]="consent()"
                  (change)="consent.set($any($event.target).checked)"
                />
                <span>
                  I agree to the Seller Terms of Service and Privacy Policy and consent to OTP verification.
                </span>
              </label>
              @if (submitted() && !consent()) {
                <span class="auth-error" role="alert">Please accept the terms and privacy consent to continue.</span>
              }

              <button type="submit" class="login-button">
                <span>Continue with OTP</span>
                <lucide-icon class="arrow-icon" [img]="ArrowRight" [size]="18" [strokeWidth]="1.75" aria-hidden="true" />
              </button>
            </form>

            <p class="auth-register-link">
              Already a seller? <a routerLink="/seller/login">Log In</a>
            </p>
          </div>
        </section>
      </div>
    </main>
  `,
})
export class SellerRegisterComponent {
  readonly auth = inject(SellerAuthService)
  private readonly router = inject(Router)

  readonly ArrowRight = ArrowRight
  readonly Mail = Mail
  readonly Phone = Phone
  readonly User = User

  readonly method = signal<ContactMethod>('mobile')
  readonly submitted = signal(false)
  readonly fullName = signal('')
  readonly mobile = signal('')
  readonly email = signal('')
  readonly consent = signal(false)

  readonly nameValid = computed(() => this.fullName().trim().length >= 2)
  readonly mobileValid = computed(() => /^[6-9]\d{9}$/.test(this.mobile().trim()))
  readonly emailValid = computed(() => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email().trim()))

  setMethod(next: ContactMethod): void {
    this.method.set(next)
    this.submitted.set(false)
  }

  onSubmit(event: Event): void {
    event.preventDefault()
    this.submitted.set(true)
    const contactOk = this.method() === 'mobile' ? this.mobileValid() : this.emailValid()
    if (!this.nameValid() || !contactOk || !this.consent()) return

    this.auth.startOtpSession({
      mode: 'register',
      fullName: this.fullName().trim(),
      method: this.method(),
      contactValue: this.method() === 'mobile' ? this.mobile().trim() : this.email().trim(),
    })
    void this.router.navigate(['/seller/verify'])
  }
}
