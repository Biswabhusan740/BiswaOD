import { ChangeDetectionStrategy, Component, signal } from '@angular/core'
import { RouterLink } from '@angular/router'

@Component({
  selector: 'odop-seller-registration',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <main class="odop-section odop-container odop-seller-registration" aria-labelledby="seller-register-heading">
      <a class="odop-seller-back-link" routerLink="/become-a-seller">← Seller information</a>
      <div class="odop-seller-register-layout">
        <div>
          <h1 id="seller-register-heading">Let’s begin<br /><em>with your story.</em></h1>
          <p class="odop-seller-register-intro">
            Share a few details about your craft. This preview does not save or transmit your information; OTP and KYC verification are not connected yet.
          </p>
          <ol class="odop-seller-steps odop-seller-register-steps">
            @for (step of steps; track step; let index = $index) {
              <li [class.is-current]="index === 0">
                <span class="odop-seller-step-number">0{{ index + 1 }}</span>
                <div><h2>{{ step }}</h2></div>
              </li>
            }
          </ol>
        </div>

        <form class="odop-seller-register-form" #sellerForm (submit)="submit($event, sellerForm)">
          <h2>Seller &amp; artisan details</h2>
          <label>
            Your name
            <input name="name" autocomplete="name" required />
          </label>
          <label>
            Seller type
            <select name="sellerType" required>
              <option value="">Choose one</option>
              <option>Independent artisan</option>
              <option>Artisan collective</option>
              <option>Cooperative</option>
              <option>Self-help group</option>
            </select>
          </label>
          <div class="odop-seller-form-row">
            <label>
              District
              <input name="district" autocomplete="address-level2" required />
            </label>
            <label>
              Craft
              <input name="craft" required />
            </label>
          </div>
          <label>
            Email address
            <input name="email" type="email" autocomplete="email" required />
          </label>
          <label>
            Mobile number
            <input name="phone" type="tel" autocomplete="tel" inputmode="tel" required />
          </label>
          <button class="odop-gold-btn" type="submit">Preview application</button>
          @if (submitted()) {
            <p class="odop-seller-form-status" role="status">
              Preview only — your details were not saved or sent. Registration will open when seller verification is connected.
            </p>
          }
        </form>
      </div>
    </main>
  `,
})
export class SellerRegistrationComponent {
  readonly submitted = signal(false)
  readonly steps = [
    'Introduction',
    'Registration & OTP',
    'Artisan details',
    'KYC & bank verification',
    'Application review',
    'Seller dashboard',
  ]

  submit(event: SubmitEvent, form: HTMLFormElement): void {
    event.preventDefault()
    if (!form.reportValidity()) return
    this.submitted.set(true)
  }
}
