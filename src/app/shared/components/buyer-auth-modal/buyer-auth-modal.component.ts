import { ChangeDetectionStrategy, Component, HostListener, computed, inject, signal } from '@angular/core'
import { ArrowRight, CheckCircle2, Mail, Smartphone, X, LucideAngularModule } from 'lucide-angular'
import { BuyerAuthModalService } from '../../services/buyer-auth-modal.service'

type AuthMethod = 'email' | 'mobile'
type AuthStep = 'entry' | 'otp' | 'name' | 'success'

@Component({
  selector: 'odop-buyer-auth-modal',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideAngularModule],
  template: `
    @if (modal.isOpen()) {
      <div class="bam-backdrop" (click)="closeModal()" role="dialog" aria-modal="true" aria-labelledby="bam-heading">
        <div class="bam-shell" (click)="$event.stopPropagation()">
          <!-- Left Visual Section (45%): Abstract Liquid Glass + Original ODOP Logo -->
          <div class="bam-left">
            <img src="/images/auth-liquid-glass.jpg" alt="" aria-hidden="true" class="bam-left-art" />
            <img src="/images/odop-logo.png" alt="ODOP Odisha" class="bam-logo" />
          </div>

          <!-- Right Authentication Section (58%) -->
          <div class="bam-right">
            <button type="button" class="bam-close" aria-label="Close authentication modal" (click)="closeModal()">
              <lucide-icon [img]="X" [size]="20" />
            </button>

            @if (step() === 'entry') {
              <div class="bam-header">
                <h2 id="bam-heading">Welcome Back</h2>
                <p>Log in or sign up to continue</p>
              </div>

              <!-- Segmented Method Switch -->
              <div class="bam-switch" role="tablist" aria-label="Authentication method">
                <button
                  type="button"
                  role="tab"
                  [attr.aria-selected]="method() === 'email'"
                  [class.is-active]="method() === 'email'"
                  (click)="switchMethod('email')"
                >
                  <lucide-icon [img]="Mail" [size]="18" aria-hidden="true" />
                  <span>Email</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  [attr.aria-selected]="method() === 'mobile'"
                  [class.is-active]="method() === 'mobile'"
                  (click)="switchMethod('mobile')"
                >
                  <lucide-icon [img]="Smartphone" [size]="18" aria-hidden="true" />
                  <span>Mobile (OTP)</span>
                </button>
              </div>

              <!-- Email / Mobile Input -->
              @if (method() === 'email') {
                <div class="bam-field">
                  <label class="bam-sr-only" for="bam-email">Email address</label>
                  <div class="bam-input-wrap">
                    <lucide-icon [img]="Mail" [size]="18" class="bam-input-icon" aria-hidden="true" />
                    <input
                      id="bam-email"
                      type="email"
                      placeholder="Enter your email address"
                      [value]="emailValue()"
                      (input)="emailValue.set($any($event.target).value); errorMsg.set('')"
                      (keydown.enter)="sendOtp()"
                    />
                  </div>
                </div>
              } @else {
                <div class="bam-field">
                  <label class="bam-sr-only" for="bam-mobile">Mobile number</label>
                  <div class="bam-input-wrap">
                    <lucide-icon [img]="Smartphone" [size]="18" class="bam-input-icon" aria-hidden="true" />
                    <span class="bam-cc">+91</span>
                    <span class="bam-cc-sep" aria-hidden="true"></span>
                    <input
                      id="bam-mobile"
                      type="tel"
                      inputmode="numeric"
                      maxlength="10"
                      placeholder="Enter mobile number"
                      [value]="mobileValue()"
                      (input)="mobileValue.set($any($event.target).value); errorMsg.set('')"
                      (keydown.enter)="sendOtp()"
                    />
                  </div>
                </div>
              }

              @if (errorMsg()) {
                <p class="bam-error" role="alert">{{ errorMsg() }}</p>
              }

              <button type="button" class="bam-primary-btn" [disabled]="loading()" (click)="sendOtp()">
                <span>{{ loading() ? 'Sending OTP...' : 'Send OTP' }}</span>
                <lucide-icon [img]="ArrowRight" [size]="18" aria-hidden="true" />
              </button>

              <div class="bam-or"><span>or</span></div>

              <!-- Icon-Only Social Buttons -->
              <div class="bam-social-row">
                <button type="button" class="bam-social-btn" aria-label="Continue with Google" (click)="socialSignIn('Google User')">
                  <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
                    <path fill="#EA4335" d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.9-5.5 3.9-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.7 3.4 14.6 2.5 12 2.5 6.8 2.5 2.5 6.8 2.5 12s4.3 9.5 9.5 9.5c5.5 0 9.1-3.8 9.1-9.2 0-.6-.1-1.1-.2-1.6H12z"/>
                    <path fill="#34A853" d="M3.6 7.3l3.2 2.3C7.7 7.4 9.7 6 12 6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.7 3.4 14.6 2.5 12 2.5c-3.7 0-6.9 2.1-8.4 4.8z"/>
                    <path fill="#FBBC05" d="M12 21.5c2.5 0 4.6-.8 6.2-2.3l-2.9-2.4c-.8.5-1.9.9-3.3.9-2.5 0-4.7-1.7-5.5-4l-3.2 2.5c1.6 3.1 4.8 5.3 8.7 5.3z"/>
                    <path fill="#4285F4" d="M21.1 12.3c0-.6-.1-1.1-.2-1.6H12v3.9h5.5c-.3 1.4-1.1 2.5-2.2 3.2l2.9 2.4c1.7-1.6 2.9-4 2.9-7.9z"/>
                  </svg>
                </button>
                <button type="button" class="bam-social-btn" aria-label="Continue with Apple" (click)="socialSignIn('Apple User')">
                  <svg viewBox="0 0 24 24" width="26" height="26" fill="#000000" aria-hidden="true">
                    <path d="M16.37 12.63c-.02-2.12 1.73-3.14 1.81-3.19-1-1.45-2.54-1.65-3.09-1.67-1.3-.14-2.56.78-3.22.78-.67 0-1.69-.76-2.79-.74-1.42.02-2.74.84-3.47 2.12-1.5 2.59-.38 6.42 1.06 8.51.72 1.03 1.56 2.18 2.66 2.14 1.08-.04 1.49-.69 2.79-.69 1.29 0 1.67.69 2.8.67 1.16-.02 1.88-1.04 2.58-2.08.84-1.2 1.17-2.38 1.19-2.44-.03-.01-2.3-.88-2.32-3.41zM14.27 6.38c.58-.72.98-1.7.87-2.69-.84.04-1.88.57-2.48 1.28-.53.62-1.01 1.63-.88 2.6.95.07 1.91-.48 2.49-1.19z"/>
                  </svg>
                </button>
              </div>
            }

            @if (step() === 'otp') {
              <div class="bam-header">
                <h2 id="bam-heading">Verify your identity</h2>
                <p>
                  Enter the 6-digit code sent to <strong>{{ maskedContact() }}</strong>
                  <button type="button" class="bam-edit-btn" (click)="step.set('entry')">Edit</button>
                </p>
              </div>

              <div class="bam-otp-grid" (paste)="onOtpPaste($event)">
                @for (digit of otpDigits(); track $index; let i = $index) {
                  <input
                    type="text"
                    inputmode="numeric"
                    maxlength="1"
                    autocomplete="one-time-code"
                    class="bam-otp-cell"
                    [value]="digit"
                    [attr.aria-label]="'OTP digit ' + (i + 1)"
                    (input)="onOtpInput($event, i)"
                    (keydown.backspace)="onOtpBackspace($event, i)"
                  />
                }
              </div>

              @if (errorMsg()) {
                <p class="bam-error" role="alert">{{ errorMsg() }}</p>
              }

              <button type="button" class="bam-primary-btn" (click)="verifyOtp()">
                <span>Verify &amp; Continue</span>
                <lucide-icon [img]="ArrowRight" [size]="18" aria-hidden="true" />
              </button>

              <p class="bam-resend">
                Didn't receive the code?
                @if (resendSeconds() > 0) {
                  <span>Resend OTP in 00:{{ resendSeconds() < 10 ? '0' + resendSeconds() : resendSeconds() }}</span>
                } @else {
                  <button type="button" class="bam-edit-btn" (click)="resendOtp()">Resend OTP</button>
                }
              </p>
            }

            @if (step() === 'name') {
              <div class="bam-header">
                <h2 id="bam-heading">Complete your profile</h2>
                <p>Enter your name to finish signing up</p>
              </div>

              @if (method() === 'mobile') {
                <div class="bam-field">
                  <label class="bam-sr-only" for="bam-fullname">Full name</label>
                  <div class="bam-input-wrap">
                    <input
                      id="bam-fullname"
                      type="text"
                      placeholder="Enter your full name"
                      [value]="fullName()"
                      (input)="fullName.set($any($event.target).value); errorMsg.set('')"
                      (keydown.enter)="completeRegistration()"
                    />
                  </div>
                </div>
              } @else {
                <div class="bam-field">
                  <label class="bam-sr-only" for="bam-firstname">First name</label>
                  <div class="bam-input-wrap">
                    <input
                      id="bam-firstname"
                      type="text"
                      placeholder="First name"
                      [value]="firstName()"
                      (input)="firstName.set($any($event.target).value); errorMsg.set('')"
                    />
                  </div>
                </div>
                <div class="bam-field">
                  <label class="bam-sr-only" for="bam-lastname">Last name</label>
                  <div class="bam-input-wrap">
                    <input
                      id="bam-lastname"
                      type="text"
                      placeholder="Last name"
                      [value]="lastName()"
                      (input)="lastName.set($any($event.target).value); errorMsg.set('')"
                      (keydown.enter)="completeRegistration()"
                    />
                  </div>
                </div>
              }

              @if (errorMsg()) {
                <p class="bam-error" role="alert">{{ errorMsg() }}</p>
              }

              <button type="button" class="bam-primary-btn" (click)="completeRegistration()">
                <span>Complete &amp; Continue</span>
                <lucide-icon [img]="ArrowRight" [size]="18" aria-hidden="true" />
              </button>
            }

            @if (step() === 'success') {
              <div class="bam-success">
                <lucide-icon [img]="CheckCircle2" [size]="54" class="bam-success-icon" aria-hidden="true" />
                <h2 id="bam-heading">You're logged in!</h2>
                <p>Continue your shopping experience.</p>
              </div>
            }
          </div>
        </div>
      </div>
    }
  `,
  styles: [`
    .bam-backdrop {
      position: fixed;
      inset: 0;
      z-index: 2000;
      background: rgba(30, 12, 14, 0.42);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      display: grid;
      place-items: center;
      padding: 16px;
    }

    .bam-shell {
      position: relative;
      isolation: isolate;
      width: min(920px, calc(100vw - 48px));
      min-height: 520px;
      max-height: calc(100dvh - 48px);
      border-radius: 32px;
      overflow: hidden;
      display: grid;
      grid-template-columns: 45% 55%;
      background:
        radial-gradient(ellipse at 8% 0%, rgba(255, 255, 255, 0.95), transparent 48%),
        linear-gradient(125deg, rgba(253, 248, 243, 0.96), rgba(247, 232, 220, 0.92) 55%, rgba(253, 248, 243, 0.88));
      backdrop-filter: blur(40px) saturate(150%);
      -webkit-backdrop-filter: blur(40px) saturate(150%);
      border: 1px solid rgba(255, 255, 255, 0.9);
      box-shadow:
        0 40px 100px rgba(44, 6, 8, 0.22),
        0 12px 32px rgba(88, 21, 25, 0.12),
        inset 0 2px 3px rgba(255, 255, 255, 0.98),
        inset 0 -2px 4px rgba(255, 255, 255, 0.45);
      animation: bamIn 360ms cubic-bezier(0.22, 1, 0.36, 1) both;
    }

    .bam-shell::before {
      content: '';
      position: absolute;
      inset: 0;
      border-radius: inherit;
      padding: 1.5px;
      pointer-events: none;
      z-index: 5;
      background: linear-gradient(135deg, #FFFFFF 0%, rgba(255, 255, 255, 0.18) 24%, rgba(255, 232, 211, 0.85) 48%, rgba(255, 255, 255, 0.12) 72%, #FFFFFF 100%);
      -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
      -webkit-mask-composite: xor;
      mask-composite: exclude;
    }

    @keyframes bamIn {
      from { opacity: 0; transform: translateY(12px) scale(0.96); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }

    /* Left Liquid Glass Artwork */
    .bam-left {
      position: relative;
      display: grid;
      place-items: center;
      min-height: 100%;
      overflow: hidden;
      padding: 36px;
    }

    .bam-left-art {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      pointer-events: none;
      z-index: 0;
      -webkit-mask-image: linear-gradient(to right, #000 0%, #000 75%, transparent 100%);
      mask-image: linear-gradient(to right, #000 0%, #000 75%, transparent 100%);
    }

    .bam-logo {
      position: relative;
      z-index: 2;
      display: block;
      width: min(100%, 300px);
      height: auto;
      object-fit: contain;
      filter: drop-shadow(0 4px 8px rgba(88, 21, 25, 0.06));
    }

    /* Right Auth Form */
    .bam-right {
      position: relative;
      padding: 44px 48px;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }

    .bam-close {
      position: absolute;
      top: 22px;
      right: 22px;
      width: 40px;
      height: 40px;
      border-radius: 50%;
      border: 0;
      background: rgba(255, 255, 255, 0.55);
      color: #241815;
      display: grid;
      place-items: center;
      cursor: pointer;
    }

    .bam-header { text-align: center; margin-bottom: 24px; }
    .bam-header h2 { margin: 0; font-family: var(--font-serif, Georgia, 'Playfair Display', serif); font-size: 34px; font-weight: 700; color: #581519; }
    .bam-header p { margin: 6px 0 0; font-size: 15px; color: #59443C; }

    .bam-switch {
      display: grid;
      grid-template-columns: 1fr 1fr;
      height: 52px;
      padding: 4px;
      border-radius: 100px;
      background: rgba(255, 255, 255, 0.6);
      border: 1px solid rgba(255, 255, 255, 0.85);
      margin-bottom: 18px;
    }

    .bam-switch button {
      border: 0;
      border-radius: 100px;
      background: transparent;
      color: #581519;
      font-size: 14.5px;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      cursor: pointer;
      transition: background 240ms ease, color 240ms ease;
    }

    .bam-switch button.is-active {
      background: linear-gradient(115deg, #A51630 0%, #850E19 48%, #580710 100%);
      color: #FFFFFF;
      box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.25), 0 4px 12px rgba(133, 14, 25, 0.16);
    }

    .bam-sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
    }

    .bam-field { margin-bottom: 16px; }

    .bam-input-wrap {
      display: flex;
      align-items: center;
      height: 54px;
      padding: 0 16px;
      border-radius: 14px;
      background: rgba(255, 255, 255, 0.78);
      border: 1px solid #DDCDBD;
      gap: 10px;
    }

    .bam-input-icon { color: #59443C; flex-shrink: 0; }
    .bam-cc { font-weight: 600; color: #241815; font-size: 15px; }
    .bam-cc-sep { width: 1px; height: 20px; background: #DDCDBD; }

    .bam-input-wrap input {
      flex: 1;
      min-width: 0;
      border: 0;
      background: transparent;
      font-size: 15.5px;
      color: #241815;
      outline: none;
    }

    .bam-error { margin: -8px 0 12px; font-size: 13px; font-weight: 600; color: #850E19; }

    .bam-primary-btn {
      width: 100%;
      height: 54px;
      border-radius: 100px;
      border: 1px solid rgba(255, 255, 255, 0.35);
      background: linear-gradient(115deg, #A51630 0%, #850E19 48%, #580710 100%);
      box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.25), 0 6px 16px rgba(133, 14, 25, 0.14);
      color: #FFFFFF;
      font-size: 16px;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      cursor: pointer;
    }

    .bam-or {
      display: flex;
      align-items: center;
      gap: 14px;
      margin: 20px 0 16px;
      color: #59443C;
      font-size: 13.5px;
    }

    .bam-or::before,
    .bam-or::after {
      content: '';
      flex: 1;
      height: 1px;
      background: #DDCDBD;
    }

    .bam-social-row {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 16px;
    }

    .bam-social-btn {
      width: 88px;
      height: 54px;
      border-radius: 18px;
      background: linear-gradient(145deg, rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.36));
      border: 1px solid rgba(255, 255, 255, 0.95);
      box-shadow: inset 0 2px 3px rgba(255, 255, 255, 0.95), inset 0 -1px 2px rgba(88, 21, 25, 0.06), 0 5px 12px rgba(88, 21, 25, 0.07);
      display: grid;
      place-items: center;
      cursor: pointer;
      transition: transform 200ms ease;
    }

    .bam-social-btn:hover { transform: translateY(-2px); }

    .bam-edit-btn {
      border: 0;
      background: transparent;
      color: #850E19;
      font-weight: 600;
      text-decoration: underline;
      cursor: pointer;
      margin-left: 6px;
    }

    .bam-otp-grid {
      display: grid;
      grid-template-columns: repeat(6, 1fr);
      gap: 10px;
      margin-bottom: 18px;
    }

    .bam-otp-cell {
      width: 100%;
      min-width: 0;
      box-sizing: border-box;
      height: 56px;
      text-align: center;
      font-size: 20px;
      font-weight: 700;
      color: #581519;
      border-radius: 12px;
      border: 1px solid #DDCDBD;
      background: rgba(255, 255, 255, 0.85);
      outline: none;
    }

    .bam-otp-cell:focus { border-color: #850E19; }

    .bam-resend { text-align: center; margin: 16px 0 0; font-size: 13.5px; color: #59443C; }

    .bam-success {
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 10px;
    }

    .bam-success-icon { color: #28552F; }
    .bam-success h2 { margin: 0; color: #581519; font-size: 28px; }
    .bam-success p { margin: 0; color: #59443C; }

    @media (max-width: 820px) {
      .bam-shell { grid-template-columns: 1fr; min-height: auto; border-radius: 28px; }
      .bam-left { display: none; }
      .bam-right { padding: 36px 24px; }
    }
  `],
})
export class BuyerAuthModalComponent {
  readonly modal = inject(BuyerAuthModalService)

  readonly ArrowRight = ArrowRight
  readonly CheckCircle2 = CheckCircle2
  readonly Mail = Mail
  readonly Smartphone = Smartphone
  readonly X = X

  readonly method = signal<AuthMethod>('email')
  readonly step = signal<AuthStep>('entry')
  readonly emailValue = signal('')
  readonly mobileValue = signal('')
  readonly fullName = signal('')
  readonly firstName = signal('')
  readonly lastName = signal('')
  readonly errorMsg = signal('')
  readonly loading = signal(false)
  readonly otpDigits = signal<string[]>(['', '', '', '', '', ''])
  readonly resendSeconds = signal(30)

  private timerId: number | null = null

  readonly maskedContact = computed(() => {
    if (this.method() === 'email') {
      const e = this.emailValue().trim()
      const [u, d] = e.split('@')
      return u && d ? `${u.slice(0, 2)}***@${d}` : e
    }
    const m = this.mobileValue().trim()
    return `+91 ******${m.slice(-4)}`
  })

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.modal.isOpen()) {
      this.closeModal()
    }
  }

  switchMethod(next: AuthMethod): void {
    this.method.set(next)
    this.errorMsg.set('')
  }

  sendOtp(): void {
    if (this.method() === 'email') {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.emailValue().trim())) {
        this.errorMsg.set('Please enter a valid email address.')
        return
      }
    } else if (!/^\d{10}$/.test(this.mobileValue().trim())) {
      this.errorMsg.set('Please enter a valid 10-digit mobile number.')
      return
    }

    this.loading.set(true)
    window.setTimeout(() => {
      this.loading.set(false)
      this.otpDigits.set(['', '', '', '', '', ''])
      this.step.set('otp')
      this.startResendTimer()
    }, 350)
  }

  onOtpInput(event: Event, index: number): void {
    const input = event.target as HTMLInputElement
    const val = input.value.replace(/\D/g, '').slice(-1)
    input.value = val
    const next = [...this.otpDigits()]
    next[index] = val
    this.otpDigits.set(next)
    this.errorMsg.set('')
    if (val && index < 5) {
      const cells = input.parentElement?.querySelectorAll('input')
      ;(cells?.[index + 1] as HTMLInputElement | undefined)?.focus()
    }
  }

  onOtpBackspace(event: Event, index: number): void {
    const input = event.target as HTMLInputElement
    if (!input.value && index > 0) {
      const cells = input.parentElement?.querySelectorAll('input')
      ;(cells?.[index - 1] as HTMLInputElement | undefined)?.focus()
    }
  }

  onOtpPaste(event: ClipboardEvent): void {
    const text = event.clipboardData?.getData('text')?.replace(/\D/g, '').slice(0, 6) ?? ''
    if (text.length === 6) {
      event.preventDefault()
      this.otpDigits.set(text.split(''))
    }
  }

  verifyOtp(): void {
    if (this.otpDigits().join('').length < 6) {
      this.errorMsg.set('Please enter the 6-digit verification code.')
      return
    }
    this.clearTimer()
    this.errorMsg.set('')
    this.step.set('name')
  }

  completeRegistration(): void {
    if (this.method() === 'mobile') {
      const name = this.fullName().trim()
      if (!name) {
        this.errorMsg.set('Please enter your full name.')
        return
      }
      this.completeAuth(name)
    } else {
      const first = this.firstName().trim()
      const last = this.lastName().trim()
      if (!first || !last) {
        this.errorMsg.set('Please enter both first and last name.')
        return
      }
      this.completeAuth(`${first} ${last}`)
    }
  }

  socialSignIn(providerLabel: string): void {
    this.completeAuth(providerLabel)
  }

  resendOtp(): void {
    this.startResendTimer()
  }

  closeModal(): void {
    this.clearTimer()
    this.step.set('entry')
    this.errorMsg.set('')
    this.modal.close()
  }

  private completeAuth(label: string): void {
    this.clearTimer()
    this.modal.completeLogin(label)
    this.step.set('success')
    window.setTimeout(() => {
      this.closeModal()
    }, 1200)
  }

  private startResendTimer(): void {
    this.clearTimer()
    this.resendSeconds.set(30)
    this.timerId = window.setInterval(() => {
      const curr = this.resendSeconds()
      if (curr <= 1) {
        this.resendSeconds.set(0)
        this.clearTimer()
      } else {
        this.resendSeconds.set(curr - 1)
      }
    }, 1000)
  }

  private clearTimer(): void {
    if (this.timerId !== null) {
      window.clearInterval(this.timerId)
      this.timerId = null
    }
  }
}
