import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core'
import { RouterLink } from '@angular/router'
import { ArrowLeft, ArrowRight, CheckCircle2, LucideAngularModule, Users } from 'lucide-angular'

@Component({
  selector: 'odop-seller-recover',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, LucideAngularModule],
  template: `
    <div class="sa-form-card">
      @if (sent()) {
        <div class="sa-verify-success" role="status">
          <lucide-icon [img]="CheckCircle2" [size]="44" [strokeWidth]="1.6" aria-hidden="true" />
          <h2>Recovery Instructions Sent</h2>
          <p>
            If an account matches the details provided, verification instructions have been sent to your registered contact method.
          </p>
          <a class="sa-primary-btn" routerLink="/seller/login">
            <span>Return to Login</span>
            <lucide-icon [img]="ArrowRight" [size]="18" aria-hidden="true" />
          </a>
        </div>
      } @else {
        <div class="sa-form-head">
          <a class="sa-inline-back" routerLink="/seller/login">
            <lucide-icon [img]="ArrowLeft" [size]="15" aria-hidden="true" />
            <span>Back to Seller Login</span>
          </a>
          <h2>Recover your seller account.</h2>
          <p>Enter your registered mobile number or email address to receive account recovery guidance.</p>
        </div>

        <form class="sa-form" (submit)="onSubmit($event)" novalidate>
          <div class="sa-field">
            <label for="sa-recover-id">Registered Mobile Number or Email</label>
            <input
              id="sa-recover-id"
              type="text"
              [value]="identifier()"
              (input)="identifier.set($any($event.target).value)"
              placeholder="e.g. 9876543210 or name@example.com"
              [class.is-invalid]="submitted() && !identifierValid()"
            />
            @if (submitted() && !identifierValid()) {
              <span class="sa-error" role="alert">Please enter your registered mobile number or email address.</span>
            }
          </div>

          <button type="submit" class="sa-primary-btn">
            <span>Send Recovery Instructions</span>
            <lucide-icon [img]="ArrowRight" [size]="18" [strokeWidth]="1.75" aria-hidden="true" />
          </button>
        </form>

        <div class="sa-form-links">
          <div class="sa-assist-strip">
            <a routerLink="/become-a-seller" fragment="documents">
              <lucide-icon [img]="Users" [size]="15" aria-hidden="true" />
              <span>Need assisted recovery? Contact field support</span>
            </a>
          </div>
        </div>
      }
    </div>
  `,
})
export class SellerRecoverComponent {
  readonly ArrowLeft = ArrowLeft
  readonly ArrowRight = ArrowRight
  readonly CheckCircle2 = CheckCircle2
  readonly Users = Users

  readonly submitted = signal(false)
  readonly sent = signal(false)
  readonly identifier = signal('')
  readonly identifierValid = computed(() => this.identifier().trim().length >= 5)

  onSubmit(event: Event): void {
    event.preventDefault()
    this.submitted.set(true)
    if (!this.identifierValid()) return
    this.sent.set(true)
  }
}
