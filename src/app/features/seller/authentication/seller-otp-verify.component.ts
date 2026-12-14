import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  QueryList,
  ViewChildren,
  computed,
  inject,
  signal,
} from '@angular/core'
import { Router, RouterLink } from '@angular/router'
import { ArrowLeft, ArrowRight, CheckCircle2, LucideAngularModule, RefreshCw } from 'lucide-angular'
import { SellerAuthService } from './seller-auth.service'

@Component({
  selector: 'odop-seller-otp-verify',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, LucideAngularModule],
  template: `
    <div class="sa-form-card">
      @if (verified()) {
        <div class="sa-verify-success" role="status">
          <lucide-icon [img]="CheckCircle2" [size]="44" [strokeWidth]="1.6" aria-hidden="true" />
          <h2>Verification Complete</h2>
          <p>Your contact details have been verified for this frontend demonstration.</p>
          <a class="sa-primary-btn" routerLink="/become-a-seller">
            <span>Continue</span>
            <lucide-icon [img]="ArrowRight" [size]="18" aria-hidden="true" />
          </a>
        </div>
      } @else {
        <div class="sa-form-head">
          <a class="sa-inline-back" [routerLink]="backRoute()">
            <lucide-icon [img]="ArrowLeft" [size]="15" aria-hidden="true" />
            <span>Edit contact details</span>
          </a>
          <h2>Verify your {{ session()?.method === 'email' ? 'email' : 'mobile number' }}.</h2>
          <p>
            Enter the 6-digit verification code sent to
            <strong>{{ auth.maskedContact() || '+91 ••••• •1234' }}</strong>.
          </p>
        </div>

        <div class="sa-otp-group" role="group" aria-label="6-digit OTP input">
          @for (digit of digits(); track $index; let i = $index) {
            <input
              #otpInput
              type="text"
              inputmode="numeric"
              maxlength="1"
              class="sa-otp-box"
              [class.is-invalid]="errorState() !== null"
              [value]="digit"
              [attr.aria-label]="'OTP digit ' + (i + 1)"
              (input)="onDigitInput(i, $event)"
              (keydown)="onKeyDown(i, $event)"
              (paste)="onPaste($event)"
            />
          }
        </div>

        @if (errorState() === 'invalid') {
          <p class="sa-error" role="alert">The OTP entered is invalid. Please check and try again.</p>
        } @else if (errorState() === 'expired') {
          <p class="sa-error" role="alert">This OTP has expired. Please request a new code.</p>
        }

        <button
          type="button"
          class="sa-primary-btn"
          [disabled]="!isComplete() || loading()"
          (click)="onVerify()"
        >
          <span>{{ loading() ? 'Verifying...' : 'Verify & Continue' }}</span>
          @if (!loading()) {
            <lucide-icon [img]="ArrowRight" [size]="18" aria-hidden="true" />
          }
        </button>

        <div class="sa-resend-row">
          @if (countdown() > 0) {
            <span>Resend OTP in <strong>00:{{ countdown().toString().padStart(2, '0') }}</strong></span>
          } @else {
            <button type="button" class="sa-method-switch" (click)="resendOtp()">
              <lucide-icon [img]="RefreshCw" [size]="14" aria-hidden="true" />
              <span>Resend OTP</span>
            </button>
          }
        </div>

        <p class="sa-demo-hint">
          Frontend demonstration: enter any 6 digits to verify (enter <code>000000</code> for invalid state).
        </p>
      }
    </div>
  `,
})
export class SellerOtpVerifyComponent implements OnInit, OnDestroy {
  readonly auth = inject(SellerAuthService)
  private readonly router = inject(Router)

  @ViewChildren('otpInput') otpInputs!: QueryList<ElementRef<HTMLInputElement>>

  readonly ArrowLeft = ArrowLeft
  readonly ArrowRight = ArrowRight
  readonly CheckCircle2 = CheckCircle2
  readonly RefreshCw = RefreshCw

  readonly session = this.auth.pendingSession
  readonly digits = signal<string[]>(['', '', '', '', '', ''])
  readonly countdown = signal(30)
  readonly loading = signal(false)
  readonly verified = signal(false)
  readonly errorState = signal<'invalid' | 'expired' | null>(null)

  readonly isComplete = computed(() => this.digits().every((d) => /^\d$/.test(d)))
  readonly backRoute = computed(() => {
    const mode = this.session()?.mode
    if (mode === 'login') return '/seller/login'
    if (mode === 'recover') return '/seller/recover'
    return '/seller/register'
  })

  private timerId: ReturnType<typeof setInterval> | null = null

  ngOnInit(): void {
    this.startTimer()
  }

  ngOnDestroy(): void {
    if (this.timerId) clearInterval(this.timerId)
  }

  private startTimer(): void {
    if (this.timerId) clearInterval(this.timerId)
    this.countdown.set(30)
    this.timerId = setInterval(() => {
      const next = this.countdown() - 1
      if (next <= 0) {
        this.countdown.set(0)
        if (this.timerId) clearInterval(this.timerId)
      } else {
        this.countdown.set(next)
      }
    }, 1000)
  }

  onDigitInput(index: number, event: Event): void {
    const input = event.target as HTMLInputElement
    const clean = input.value.replace(/\D/g, '').slice(-1)
    input.value = clean
    this.errorState.set(null)

    const next = [...this.digits()]
    next[index] = clean
    this.digits.set(next)

    if (clean && index < 5) {
      this.otpInputs.get(index + 1)?.nativeElement.focus()
    }
  }

  onKeyDown(index: number, event: KeyboardEvent): void {
    if (event.key === 'Backspace' && !this.digits()[index] && index > 0) {
      this.otpInputs.get(index - 1)?.nativeElement.focus()
    } else if (event.key === 'ArrowLeft' && index > 0) {
      this.otpInputs.get(index - 1)?.nativeElement.focus()
    } else if (event.key === 'ArrowRight' && index < 5) {
      this.otpInputs.get(index + 1)?.nativeElement.focus()
    }
  }

  onPaste(event: ClipboardEvent): void {
    event.preventDefault()
    const pasted = event.clipboardData?.getData('text').replace(/\D/g, '').slice(0, 6) ?? ''
    if (!pasted) return
    const next = ['', '', '', '', '', '']
    for (let i = 0; i < pasted.length; i++) {
      next[i] = pasted[i]
    }
    this.digits.set(next)
    this.errorState.set(null)
    const focusIdx = Math.min(pasted.length, 5)
    this.otpInputs.get(focusIdx)?.nativeElement.focus()
  }

  resendOtp(): void {
    this.digits.set(['', '', '', '', '', ''])
    this.errorState.set(null)
    this.startTimer()
    this.otpInputs.get(0)?.nativeElement.focus()
  }

  onVerify(): void {
    if (!this.isComplete() || this.loading()) return
    this.loading.set(true)
    this.errorState.set(null)

    setTimeout(() => {
      const result = this.auth.verifyOtp(this.digits().join(''))
      this.loading.set(false)
      if (!result.ok) {
        this.errorState.set(result.error ?? 'invalid')
        return
      }
      this.verified.set(true)
    }, 350)
  }
}
