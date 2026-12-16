import { Location } from '@angular/common'
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  ViewChild,
  computed,
  inject,
  signal,
} from '@angular/core'
import { Router, RouterLink, NavigationEnd } from '@angular/router'
import { filter, Subscription } from 'rxjs'
import gsap from 'gsap'
import { Flip } from 'gsap/Flip'

gsap.registerPlugin(Flip)
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  FileUp,
  Globe,
  Hammer,
  Lock,
  LucideAngularModule,
  Mail,
  Palette,
  Phone,
  Scissors,
  ShieldCheck,
  Store,
  Trash2,
  Truck,
  User,
  Users,
} from 'lucide-angular'
import { SellerAuthService } from './seller-auth.service'
import { OtpInputComponent } from './otp-input.component'
import {
  ODISHA_DISTRICTS,
  ODOP_PRODUCT_CATEGORIES,
  RegistrationCategoryId,
  STAKEHOLDER_CATEGORIES,
} from '../models/stakeholder.data'

export type AuthMode = 'login' | 'signup'
export type LoginMethod = 'password' | 'otp'

const REG_STEPS = ['Stakeholder', 'Applicant', 'Verification', 'Business', 'Documents', 'Review'] as const

@Component({
  selector: 'odop-seller-login',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, LucideAngularModule, OtpInputComponent],
  template: `
    <main class="seller-auth-page">
      <div class="auth-background" aria-hidden="true"></div>

      <div #authShell class="auth-shell auth-shell--unified" [class.is-signup]="authMode() === 'signup'">
        <!-- SVG Rounded Diagonal ClipPath (interpolated continuously) -->
        <svg class="unified-clip-svg" width="0" height="0" aria-hidden="true">
          <defs>
            <clipPath id="odopAuthVisualClip" clipPathUnits="objectBoundingBox">
              <path
                #clipPathEl
                d="M 0.045,0 L 0.955,0 Q 1,0 0.992,0.045 L 0.892,0.955 Q 0.885,1 0.84,1 L 0.045,1 Q 0,1 0,0.955 L 0,0.045 Q 0,0 0.045,0 Z"
              />
            </clipPath>
          </defs>
        </svg>

        <!-- Persistent Visual Panel (constant 52% width, glides 0 <-> right) -->
        <aside #visualPanel class="unified-visual-panel unified-visual-panel--svg" aria-label="Odisha Heritage Showcase">
          <div class="unified-visual-inner">
            <img
              #loginImg
              class="unified-visual-img"
              src="/images/heritage/odisha-exhibition.webp"
              alt="Odisha Konark Chakra, Jagannath Temple, terracotta pottery, wooden elephant and Sambalpuri handloom"
              loading="eager"
              fetchpriority="high"
            />
            <img
              #signupImg
              class="unified-visual-img"
              src="/images/heritage/odisha-exhibition.webp"
              alt="Odisha artisans and weavers showcasing traditional crafts"
              loading="eager"
            />
            <div class="signup-visual-caption" [class.is-visible]="authMode() === 'signup'">
              <h2>Your Craft.<br /><em>Your Future.</em></h2>
            </div>
          </div>
        </aside>

        <!-- Persistent Authentication Panel -->
        <section #authPanel class="unified-auth-panel" aria-labelledby="unified-auth-heading">
          <img
            class="auth-corner-ornament"
            [class.auth-corner-ornament--signup]="authMode() === 'signup'"
            src="/images/heritage/seller-auth-ornament.webp"
            alt=""
            aria-hidden="true"
            loading="eager"
            fetchpriority="low"
            decoding="async"
          />

          <img
            class="heritage-watermark"
            src="/images/artisan-temple-sketch.webp"
            alt=""
            aria-hidden="true"
            loading="eager"
            fetchpriority="low"
          />

          <div class="auth-top-row">
            <a class="auth-logo" routerLink="/become-a-seller" aria-label="ODOP Odisha">
              <img src="/images/odop-logo.webp" alt="ODOP Odisha — One District One Product" />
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

          <div class="auth-form-stack">
            <!-- Persistent Login Form -->
            <div
              #loginFormEl
              class="auth-form-wrap auth-form-layer"
              [class.is-inactive]="authMode() !== 'login'"
              [attr.aria-hidden]="authMode() !== 'login'"
              [attr.inert]="authMode() !== 'login' ? '' : null"
            >
              <h1 id="unified-auth-heading" class="auth-heading">Welcome to ODOP</h1>
              <p class="auth-subheading">Access your ODOP stakeholder account.</p>

              <div class="register-method-tabs" role="tablist" aria-label="Login method">
                <button
                  type="button"
                  role="tab"
                  [class.is-active]="loginMethod() === 'password'"
                  [attr.aria-selected]="loginMethod() === 'password'"
                  (click)="loginMethod.set('password'); loginSubmitted.set(false)"
                >
                  <lucide-icon [img]="Lock" [size]="15" aria-hidden="true" />
                  <span>Password</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  [class.is-active]="loginMethod() === 'otp'"
                  [attr.aria-selected]="loginMethod() === 'otp'"
                  (click)="loginMethod.set('otp'); loginSubmitted.set(false)"
                >
                  <lucide-icon [img]="Phone" [size]="15" aria-hidden="true" />
                  <span>OTP Login</span>
                </button>
              </div>

              <form class="auth-form" (submit)="onLoginSubmit($event)" novalidate>
                <div class="auth-field">
                  <label for="sl-identifier">Mobile number or Email ID</label>
                  <div class="auth-input-box" [class.is-invalid]="loginSubmitted() && !loginIdentifierValid()">
                    <lucide-icon [img]="Mail" [size]="18" [strokeWidth]="1.75" aria-hidden="true" />
                    <input
                      id="sl-identifier"
                      type="text"
                      [value]="loginIdentifier()"
                      (input)="loginIdentifier.set($any($event.target).value)"
                      placeholder="Enter mobile number or email"
                      autocomplete="username"
                    />
                  </div>
                  @if (loginSubmitted() && !loginIdentifierValid()) {
                    <span class="auth-error" role="alert">Please enter your mobile number or email.</span>
                  }
                </div>

                @if (loginMethod() === 'password') {
                  <div class="auth-field">
                    <label for="sl-password">Password</label>
                    <div class="auth-input-box" [class.is-invalid]="loginSubmitted() && !loginPasswordValid()">
                      <lucide-icon [img]="Lock" [size]="18" [strokeWidth]="1.75" aria-hidden="true" />
                      <input
                        id="sl-password"
                        [type]="showPassword() ? 'text' : 'password'"
                        [value]="loginPassword()"
                        (input)="loginPassword.set($any($event.target).value)"
                        placeholder="Enter your password"
                        autocomplete="current-password"
                      />
                      <button
                        type="button"
                        class="auth-eye-btn"
                        [attr.aria-label]="showPassword() ? 'Hide password' : 'Show password'"
                        (click)="showPassword.set(!showPassword())"
                      >
                        <lucide-icon [img]="showPassword() ? EyeOff : Eye" [size]="18" [strokeWidth]="1.75" aria-hidden="true" />
                      </button>
                    </div>
                    @if (loginSubmitted() && !loginPasswordValid()) {
                      <span class="auth-error" role="alert">Please enter your password.</span>
                    }
                  </div>

                  <div class="auth-options">
                    <label class="auth-remember">
                      <input type="checkbox" [checked]="rememberMe()" (change)="rememberMe.set($any($event.target).checked)" />
                      <span>Remember me</span>
                    </label>
                    <a class="auth-forgot" routerLink="/seller/recover">Forgot Password?</a>
                  </div>
                }

                <button type="submit" class="login-button" [disabled]="loading()">
                  <span>{{ loading() ? 'Please wait...' : loginMethod() === 'otp' ? 'Continue with OTP' : 'Log In' }}</span>
                  @if (!loading()) {
                    <lucide-icon class="arrow-icon" [img]="ArrowRight" [size]="18" [strokeWidth]="1.75" aria-hidden="true" />
                  }
                </button>
              </form>

              <div class="auth-divider"><span>OR</span></div>

              <div class="auth-social-row">
                <button type="button" class="auth-social-btn" aria-label="Continue with Google" (click)="onSocialLogin('google')">
                  <img class="auth-social-icon" src="/assets/seller-login/google-logo.png" alt="" aria-hidden="true" />
                </button>
                <button type="button" class="auth-social-btn" aria-label="Continue with Apple" (click)="onSocialLogin('apple')">
                  <img class="auth-social-icon auth-social-icon--apple" src="/assets/seller-login/apple-logo.png" alt="" aria-hidden="true" />
                </button>
              </div>

              <p class="auth-register-link">
                New to ODOP?
                <button type="button" class="auth-mode-trigger" (click)="switchMode('signup')">New User Registration</button>
              </p>
            </div>

            <!-- Persistent 6-Step Registration Form -->
            <div
              #signupFormEl
              class="auth-form-wrap auth-form-layer"
              [class.is-inactive]="authMode() !== 'signup'"
              [attr.aria-hidden]="authMode() !== 'signup'"
              [attr.inert]="authMode() !== 'signup' ? '' : null"
            >
              @if (regSubmittedAppId()) {
                <div class="sa-verify-success joy-success" role="status">
                  <div class="joy-illustration" aria-hidden="true">
                    <svg viewBox="0 0 180 180" width="168" height="168" fill="none">
                      <circle cx="90" cy="90" r="72" fill="#E4F1E6" />
                      <circle class="joy-sparkle joy-s1" cx="34" cy="48" r="5" fill="#B88A50" />
                      <circle class="joy-sparkle joy-s2" cx="146" cy="44" r="6" fill="#B88A50" />
                      <circle class="joy-sparkle joy-s3" cx="152" cy="126" r="4.5" fill="#B88A50" />
                      <circle class="joy-sparkle joy-s4" cx="28" cy="124" r="4" fill="#B88A50" />
                      <circle cx="90" cy="92" r="42" fill="#FFF8ED" stroke="#27834A" stroke-width="3" />
                      <circle cx="76" cy="84" r="3.5" fill="#2C1814" />
                      <circle cx="104" cy="84" r="3.5" fill="#2C1814" />
                      <path d="M74 100 Q90 114 106 100" stroke="#581519" stroke-width="3.5" stroke-linecap="round" />
                      <circle cx="126" cy="56" r="18" fill="#27834A" />
                      <path d="M118 56 L124 62 L135 50" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                  </div>
                  <h2 class="auth-heading" style="font-size: clamp(34px, 3vw, 40px); margin-bottom: 8px;">Congratulations!</h2>
                  <p style="font-size: 20px; font-weight: 500; color: #2c1814; margin: 0 0 8px;">
                    Application Submitted Successfully
                  </p>
                  <p class="auth-subheading" style="font-size: 16px; margin: 0 0 28px;">
                    A beautiful beginning to your journey with ODOP.
                  </p>
                  <a
                    class="login-button"
                    style="width: 100%; height: 56px; margin-bottom: 16px;"
                    [routerLink]="['/seller/track-application']"
                    [queryParams]="{ ref: regSubmittedAppId() }"
                  >
                    <span>Track Application</span>
                    <lucide-icon class="arrow-icon" [img]="ArrowRight" [size]="18" aria-hidden="true" />
                  </a>
                  <a class="auth-mode-trigger" routerLink="/" style="font-size: 15px;">Return to Homepage</a>
                </div>
              } @else {
                <h2 class="auth-heading">Create Your Account</h2>
                <p class="auth-subheading">Begin your journey with ODOP.</p>

                <!-- Sticky Two-Tab Navigation -->
                <div class="reg-tabs" role="tablist" aria-label="Registration sections">
                  <button
                    type="button"
                    role="tab"
                    class="reg-tab-btn"
                    [class.is-active]="regTab() === 'seller'"
                    [class.is-completed]="sellerCompleted()"
                    [attr.aria-selected]="regTab() === 'seller'"
                    (click)="regTab.set('seller'); stepError.set(null)"
                  >
                    Seller Registration
                    @if (sellerCompleted()) {
                      <span class="reg-tab-check" aria-label="Completed">✓</span>
                    }
                  </button>
                  <button
                    type="button"
                    role="tab"
                    class="reg-tab-btn"
                    [class.is-active]="regTab() === 'business'"
                    [attr.aria-selected]="regTab() === 'business'"
                    (click)="regTab.set('business'); stepError.set(null)"
                  >
                    Business Details
                  </button>
                </div>

                <!-- TAB 1: Seller Registration (4 Sequential Screens) -->
                @if (regTab() === 'seller') {
                  <div class="reg-tab-panel" role="tabpanel">
                    <!-- Screen A: Stakeholder Selection -->
                    @if (sellerScreen() === 'stakeholder') {
                      <div class="reg-section-block">
                        <h3 class="reg-section-title">Tell Us Who You Are.</h3>
                        <div class="reg-cat-grid" role="radiogroup" aria-label="Stakeholder category">
                          @for (cat of categories; track cat.id) {
                            <button
                              type="button"
                              class="reg-cat-tile"
                              [class.is-selected]="selectedCategory() === cat.id"
                              [attr.aria-pressed]="selectedCategory() === cat.id"
                              (click)="selectedCategory.set(cat.id); stepError.set(null)"
                            >
                              <lucide-icon [img]="categoryIcon(cat.id)" [size]="18" [strokeWidth]="1.75" aria-hidden="true" />
                              <span>{{ cat.label }}</span>
                            </button>
                          }
                        </div>
                      </div>

                      <button
                        type="button"
                        class="login-button"
                        [disabled]="!selectedCategory()"
                        (click)="sellerScreen.set('personal'); stepError.set(null)"
                      >
                        <span>Continue</span>
                        <lucide-icon class="arrow-icon" [img]="ArrowRight" [size]="18" aria-hidden="true" />
                      </button>
                    }

                    <!-- Screen B: Personal Information -->
                    @if (sellerScreen() === 'personal') {
                      <div class="reg-section-block">
                        <h3 class="reg-section-title">Tell Us About Yourself.</h3>
                        <p class="form-helper" style="margin-bottom: 14px;">
                          Category: <strong>{{ currentCategoryConfig().label }}</strong>
                          · <button type="button" class="auth-mode-trigger" (click)="sellerScreen.set('stakeholder')">Edit</button>
                        </p>

                        <div class="form-grid">
                          <div class="form-field form-field--full">
                            <label class="form-label" for="sr-fullname">Applicant name</label>
                            <input
                              id="sr-fullname"
                              type="text"
                              class="form-control"
                              [value]="signupName()"
                              (input)="signupName.set($any($event.target).value)"
                              placeholder="Enter full name"
                              autocomplete="name"
                            />
                          </div>

                          <div class="form-field form-field--full">
                            <label class="form-label" for="sr-mobile">Mobile number</label>
                            <input
                              id="sr-mobile"
                              type="tel"
                              inputmode="numeric"
                              maxlength="10"
                              class="form-control"
                              [value]="signupMobile()"
                              (input)="onMobileInput($any($event.target).value)"
                              placeholder="10-digit mobile number"
                            />
                          </div>

                          <div class="form-field form-field--full">
                            <label class="form-label" for="sr-email">Email address</label>
                            <input
                              id="sr-email"
                              type="email"
                              class="form-control"
                              [value]="signupEmail()"
                              (input)="signupEmail.set($any($event.target).value)"
                              placeholder="name@example.com"
                            />
                          </div>
                        </div>
                      </div>

                      @if (stepError()) {
                        <span class="auth-error" role="alert">{{ stepError() }}</span>
                      }

                      <div class="reg-nav-row">
                        <button type="button" class="reg-back-btn" (click)="sellerScreen.set('stakeholder')">
                          <lucide-icon [img]="ArrowLeft" [size]="16" aria-hidden="true" />
                          <span>Back</span>
                        </button>
                        <button
                          type="button"
                          class="login-button"
                          [disabled]="otpStatus() === 'requesting'"
                          (click)="requestRegistrationOtp()"
                        >
                          <span>{{ otpStatus() === 'requesting' ? 'Sending OTP...' : 'Send OTP' }}</span>
                          @if (otpStatus() !== 'requesting') {
                            <lucide-icon class="arrow-icon" [img]="ArrowRight" [size]="18" aria-hidden="true" />
                          }
                        </button>
                      </div>
                    }

                    <!-- Screen C: Contact Verification -->
                    @if (sellerScreen() === 'otp') {
                      <div class="reg-section-block">
                        <h3 class="reg-section-title">Verify Your Mobile Number.</h3>
                        <p class="form-helper" style="margin-bottom: 16px;">
                          Enter the 6-digit verification code sent to <strong>+91 ••••• •{{ signupMobile().slice(-4) || '0000' }}</strong>.
                        </p>

                        <div class="form-field form-field--full">
                          <label class="form-label">6-digit OTP</label>
                          <app-otp-input
                            [value]="regOtp()"
                            [invalid]="otpError() !== null"
                            (valueChange)="onOtpValueChange($event)"
                          />
                        </div>

                        <p class="form-helper" style="margin-top: 12px;">
                          Didn't receive the code?
                          @if (resendCountdown() > 0) {
                            <span>Resend OTP in {{ resendCountdown() }}s</span>
                          } @else {
                            <button type="button" class="auth-mode-trigger" (click)="resendRegistrationOtp()">Resend OTP</button>
                          }
                          ·
                          <button type="button" class="auth-mode-trigger" (click)="changeMobileNumber()">Change Mobile Number</button>
                        </p>
                      </div>

                      @if (otpError()) {
                        <span class="auth-error" role="alert">{{ otpError() }}</span>
                      }

                      <div class="reg-nav-row">
                        <button type="button" class="reg-back-btn" (click)="changeMobileNumber()">
                          <lucide-icon [img]="ArrowLeft" [size]="16" aria-hidden="true" />
                          <span>Back</span>
                        </button>
                        <button
                          type="button"
                          class="login-button"
                          [disabled]="regOtp().length !== 6 || otpStatus() === 'verifying'"
                          (click)="verifyRegistrationOtp()"
                        >
                          <span>{{ otpStatus() === 'verifying' ? 'Verifying...' : 'Verify OTP' }}</span>
                          @if (otpStatus() !== 'verifying') {
                            <lucide-icon class="arrow-icon" [img]="ArrowRight" [size]="18" aria-hidden="true" />
                          }
                        </button>
                      </div>
                    }

                    <!-- Screen C2: Mobile Verification Success -->
                    @if (sellerScreen() === 'verified') {
                      <div class="otp-verified-screen" role="status">
                        <div class="otp-verified-badge" aria-hidden="true">
                          <span class="otp-sparkle otp-sparkle--1"></span>
                          <span class="otp-sparkle otp-sparkle--2"></span>
                          <span class="otp-sparkle otp-sparkle--3"></span>
                          <lucide-icon [img]="CheckCircle2" [size]="44" [strokeWidth]="1.8" />
                        </div>
                        <h3 class="auth-heading" style="margin-top: 12px;">You're Verified! 😊</h3>
                        <p class="auth-subheading">
                          Your mobile number has been successfully verified. Let's get your business ready for ODOP.
                        </p>
                        <button
                          type="button"
                          class="login-button"
                          (click)="sellerScreen.set('identity')"
                        >
                          <span>Continue</span>
                          <lucide-icon class="arrow-icon" [img]="ArrowRight" [size]="18" aria-hidden="true" />
                        </button>
                      </div>
                    }

                    <!-- Screen D: Identity & Documents -->
                    @if (sellerScreen() === 'identity') {
                      <div class="reg-section-block">
                        <h3 class="reg-section-title">Identity &amp; Documents</h3>
                        <div class="form-grid">
                          <div class="form-field">
                            <label class="form-label" for="sr-pan">PAN number</label>
                            <input
                              id="sr-pan"
                              type="text"
                              maxlength="10"
                              class="form-control"
                              [value]="regPan()"
                              (input)="regPan.set($any($event.target).value.toUpperCase())"
                              placeholder="ABCDE1234F"
                            />
                            <span class="form-helper">Required only where applicable.</span>
                          </div>

                          <div class="form-field">
                            <label class="form-label" for="sr-aadhaar">Aadhaar / ID reference</label>
                            <input
                              id="sr-aadhaar"
                              type="text"
                              maxlength="12"
                              class="form-control"
                              [value]="regAadhaar()"
                              (input)="regAadhaar.set($any($event.target).value)"
                              placeholder="Last 4 digits or ID"
                            />
                            <span class="form-helper">Kept confidential for verification only.</span>
                          </div>
                        </div>

                        <div class="reg-doc-list" style="margin-top: 14px;">
                          <div class="reg-doc-item">
                            <div class="reg-doc-meta">
                              <strong>Seller Profile Photograph</strong>
                              <span>Required • JPG, PNG</span>
                            </div>
                            @if (uploadedDocs()['profile_photo']) {
                              <div class="reg-doc-uploaded">
                                <lucide-icon [img]="Check" [size]="15" aria-hidden="true" />
                                <span>{{ uploadedDocs()['profile_photo'] }}</span>
                                <button type="button" aria-label="Remove file" (click)="removeDoc('profile_photo')">
                                  <lucide-icon [img]="Trash2" [size]="14" aria-hidden="true" />
                                </button>
                              </div>
                            } @else {
                              <label class="reg-upload-btn">
                                <lucide-icon [img]="FileUp" [size]="15" aria-hidden="true" />
                                <span>Upload</span>
                                <input type="file" accept="image/*" (change)="onFileSelected('profile_photo', $event)" hidden />
                              </label>
                            }
                          </div>
                        </div>
                      </div>

                      <div class="reg-nav-row">
                        <button type="button" class="reg-back-btn" (click)="sellerScreen.set('personal')">
                          <lucide-icon [img]="ArrowLeft" [size]="16" aria-hidden="true" />
                          <span>Back</span>
                        </button>
                        <button type="button" class="login-button" (click)="sellerCompleted.set(true); regTab.set('business'); businessScreen.set('biz-info')">
                          <span>Continue to Business Details</span>
                          <lucide-icon class="arrow-icon" [img]="ArrowRight" [size]="18" aria-hidden="true" />
                        </button>
                      </div>
                    }

                    <p class="auth-register-link">
                      Already registered?
                      <button type="button" class="auth-mode-trigger" (click)="switchMode('login')">Log In</button>
                      ·
                      <a
                        class="auth-mode-trigger"
                        href="/docs/ODOP_Seller_Registration_Checklist.pdf"
                        download="ODOP_Seller_Registration_Checklist.pdf"
                      >
                        Download Checklist
                      </a>
                    </p>
                  </div>
                }

                <!-- TAB 2: Business Details (4 Sequential Screens) -->
                @if (regTab() === 'business') {
                  <div class="reg-tab-panel" role="tabpanel">
                    <!-- Screen E: Business / Enterprise Information -->
                    @if (businessScreen() === 'biz-info') {
                      @if (businesses().length > 0 && editingBusinessIdx() === null) {
                        <div class="reg-section-block">
                          <h3 class="reg-section-title">Added Businesses / Production Units</h3>
                          <div class="reg-doc-list">
                            @for (biz of businesses(); track $index) {
                              <div class="reg-doc-item">
                                <div class="reg-doc-meta">
                                  <strong>{{ biz.name || currentCategoryConfig().label }}</strong>
                                  <span>{{ biz.entityType || currentCategoryConfig().label }} • {{ biz.district }} • {{ biz.productCategory }}</span>
                                </div>
                                <div class="reg-doc-uploaded">
                                  <button type="button" class="auth-mode-trigger" (click)="editBusinessEntry($index)">Edit</button>
                                  <button type="button" aria-label="Remove business" (click)="removeBusinessEntry($index)">
                                    <lucide-icon [img]="Trash2" [size]="14" aria-hidden="true" />
                                  </button>
                                </div>
                              </div>
                            }
                          </div>
                        </div>
                      }

                      <div class="reg-section-block">
                        <h3 class="reg-section-title">Business / Enterprise Information</h3>
                        <div class="form-grid">
                          <div class="form-field form-field--full">
                            <label class="form-label" for="sr-business">{{ currentCategoryConfig().businessLabel }}</label>
                            <input
                              id="sr-business"
                              type="text"
                              class="form-control"
                              [value]="regBusinessName()"
                              (input)="regBusinessName.set($any($event.target).value)"
                              [placeholder]="currentCategoryConfig().businessPlaceholder"
                            />
                          </div>

                          @if (showEntityType()) {
                            <div class="form-field">
                              <label class="form-label" for="sr-entity-type">Entity type</label>
                              <select
                                id="sr-entity-type"
                                class="form-control"
                                [value]="regEntityType()"
                                (change)="regEntityType.set($any($event.target).value)"
                              >
                                <option value="">Select entity type</option>
                                @for (et of entityTypes; track et) {
                                  <option [value]="et">{{ et }}</option>
                                }
                              </select>
                            </div>
                          }

                          <div class="form-field" [class.form-field--full]="!showEntityType()">
                            <label class="form-label" for="sr-product">Product category</label>
                            <select
                              id="sr-product"
                              class="form-control"
                              [value]="regProductCategory()"
                              (change)="regProductCategory.set($any($event.target).value)"
                            >
                              <option value="">Select product</option>
                              @for (p of productCategories; track p) {
                                <option [value]="p">{{ p }}</option>
                              }
                            </select>
                          </div>
                        </div>
                      </div>

                      <div class="reg-nav-row">
                        <button type="button" class="reg-back-btn" (click)="regTab.set('seller'); sellerScreen.set('identity')">
                          <lucide-icon [img]="ArrowLeft" [size]="16" aria-hidden="true" />
                          <span>Back</span>
                        </button>
                        <button type="button" class="login-button" (click)="businessScreen.set('biz-location')">
                          <span>Continue</span>
                          <lucide-icon class="arrow-icon" [img]="ArrowRight" [size]="18" aria-hidden="true" />
                        </button>
                      </div>
                    }

                    <!-- Screen F: Location & Craft Details -->
                    @if (businessScreen() === 'biz-location') {
                      <div class="reg-section-block">
                        <h3 class="reg-section-title">Location &amp; Craft Details</h3>
                        <div class="form-grid">
                          <div class="form-field">
                            <label class="form-label" for="sr-district">District</label>
                            <select
                              id="sr-district"
                              class="form-control"
                              [value]="regDistrict()"
                              (change)="regDistrict.set($any($event.target).value)"
                            >
                              <option value="">Select district</option>
                              @for (d of districts; track d) {
                                <option [value]="d">{{ d }}</option>
                              }
                            </select>
                          </div>

                          <div class="form-field">
                            <label class="form-label" for="sr-block">Block</label>
                            <input
                              id="sr-block"
                              type="text"
                              class="form-control"
                              [value]="regBlock()"
                              (input)="regBlock.set($any($event.target).value)"
                              placeholder="Block name"
                            />
                          </div>

                          <div class="form-field">
                            <label class="form-label" for="sr-village">Village / Town</label>
                            <input
                              id="sr-village"
                              type="text"
                              class="form-control"
                              [value]="regVillage()"
                              (input)="regVillage.set($any($event.target).value)"
                              placeholder="Village or town"
                            />
                          </div>

                          <div class="form-field">
                            <label class="form-label" for="sr-pin">PIN code</label>
                            <input
                              id="sr-pin"
                              type="text"
                              inputmode="numeric"
                              maxlength="6"
                              class="form-control"
                              [value]="regPinCode()"
                              (input)="regPinCode.set($any($event.target).value)"
                              placeholder="6-digit PIN"
                            />
                          </div>

                          <div class="form-field form-field--full">
                            <label class="form-label" for="sr-address">Complete business address</label>
                            <input
                              id="sr-address"
                              type="text"
                              class="form-control"
                              [value]="regAddress()"
                              (input)="regAddress.set($any($event.target).value)"
                              placeholder="Street, cluster, workshop location"
                            />
                          </div>

                          @if (showCraftFields()) {
                            <div class="form-field">
                              <label class="form-label" for="sr-technique">Craft / Weaving technique</label>
                              <input
                                id="sr-technique"
                                type="text"
                                class="form-control"
                                [value]="regCraftTechnique()"
                                (input)="regCraftTechnique.set($any($event.target).value)"
                                placeholder="e.g. Tie-and-dye Ikat"
                              />
                            </div>

                            <div class="form-field">
                              <label class="form-label" for="sr-artisan-id">Artisan / Weaver ID</label>
                              <input
                                id="sr-artisan-id"
                                type="text"
                                class="form-control"
                                [value]="regArtisanId()"
                                (input)="regArtisanId.set($any($event.target).value)"
                                placeholder="Pehchan / Weaver ID"
                              />
                              <span class="form-helper">Required only where applicable.</span>
                            </div>

                            <div class="form-field form-field--full">
                              <label class="form-label" for="sr-gi">GI / Authorised product information</label>
                              <input
                                id="sr-gi"
                                type="text"
                                class="form-control"
                                [value]="regGiProduct()"
                                (input)="regGiProduct.set($any($event.target).value)"
                                placeholder="GI tag or registration number (optional)"
                              />
                            </div>
                          }
                        </div>
                      </div>

                      <div class="reg-nav-row">
                        <button type="button" class="reg-back-btn" (click)="businessScreen.set('biz-info')">
                          <lucide-icon [img]="ArrowLeft" [size]="16" aria-hidden="true" />
                          <span>Back</span>
                        </button>
                        <button type="button" class="login-button" (click)="businessScreen.set('biz-docs')">
                          <span>Continue</span>
                          <lucide-icon class="arrow-icon" [img]="ArrowRight" [size]="18" aria-hidden="true" />
                        </button>
                      </div>
                    }

                    <!-- Screen G: Business Documents & Banking -->
                    @if (businessScreen() === 'biz-docs') {
                      <div class="reg-section-block">
                        <h3 class="reg-section-title">Business Documents &amp; Settlement</h3>
                        <div class="reg-doc-list" style="margin-bottom: 16px;">
                          @for (doc of currentCategoryConfig().documents; track doc.id) {
                            <div class="reg-doc-item">
                              <div class="reg-doc-meta">
                                <strong>{{ doc.label }}</strong>
                                <span>{{ doc.required ? 'Required' : 'Optional' }} • {{ doc.formats }}</span>
                              </div>
                              @if (uploadedDocs()[doc.id]) {
                                <div class="reg-doc-uploaded">
                                  <lucide-icon [img]="Check" [size]="15" aria-hidden="true" />
                                  <span>{{ uploadedDocs()[doc.id] }}</span>
                                  <button type="button" aria-label="Remove file" (click)="removeDoc(doc.id)">
                                    <lucide-icon [img]="Trash2" [size]="14" aria-hidden="true" />
                                  </button>
                                </div>
                              } @else {
                                <label class="reg-upload-btn">
                                  <lucide-icon [img]="FileUp" [size]="15" aria-hidden="true" />
                                  <span>Upload</span>
                                  <input type="file" (change)="onFileSelected(doc.id, $event)" hidden />
                                </label>
                              }
                            </div>
                          }
                        </div>

                        <div class="form-grid">
                          <div class="form-field">
                            <label class="form-label" for="sr-bank-holder">Account holder name</label>
                            <input
                              id="sr-bank-holder"
                              type="text"
                              class="form-control"
                              [value]="regBankHolder()"
                              (input)="regBankHolder.set($any($event.target).value)"
                              placeholder="As per bank passbook"
                            />
                          </div>

                          <div class="form-field">
                            <label class="form-label" for="sr-bank-acct">Bank account number</label>
                            <input
                              id="sr-bank-acct"
                              type="text"
                              inputmode="numeric"
                              class="form-control"
                              [value]="regBankAccount()"
                              (input)="regBankAccount.set($any($event.target).value)"
                              placeholder="Account number"
                            />
                          </div>

                          <div class="form-field">
                            <label class="form-label" for="sr-ifsc">IFSC code</label>
                            <input
                              id="sr-ifsc"
                              type="text"
                              class="form-control"
                              [value]="regIfsc()"
                              (input)="regIfsc.set($any($event.target).value.toUpperCase())"
                              placeholder="SBIN0001234"
                            />
                          </div>

                          <div class="form-field">
                            <label class="form-label" for="sr-upi">UPI ID</label>
                            <input
                              id="sr-upi"
                              type="text"
                              class="form-control"
                              [value]="regUpiId()"
                              (input)="regUpiId.set($any($event.target).value)"
                              placeholder="name@upi (optional)"
                            />
                          </div>
                        </div>
                      </div>

                      <div class="reg-nav-row">
                        <button type="button" class="reg-back-btn" (click)="businessScreen.set('biz-location')">
                          <lucide-icon [img]="ArrowLeft" [size]="16" aria-hidden="true" />
                          <span>Back</span>
                        </button>
                        <button type="button" class="login-button" (click)="businessScreen.set('review')">
                          <span>Review &amp; Submit</span>
                          <lucide-icon class="arrow-icon" [img]="ArrowRight" [size]="18" aria-hidden="true" />
                        </button>
                      </div>
                    }

                    <!-- Screen H: Review & Submit -->
                    @if (businessScreen() === 'review') {
                      <div class="reg-section-block">
                        <h3 class="reg-section-title">Review &amp; Submit</h3>
                        <div class="reg-review-box">
                          <div><span>Category</span><strong>{{ currentCategoryConfig().label }}</strong></div>
                          <div><span>Applicant</span><strong>{{ signupName() }}</strong></div>
                          <div><span>Contact</span><strong>+91 {{ signupMobile() }} • {{ signupEmail() }}</strong></div>
                          <div><span>Location</span><strong>{{ regDistrict() }}{{ regBlock() ? ', ' + regBlock() : '' }}{{ regVillage() ? ' (' + regVillage() + ')' : '' }}</strong></div>
                          <div><span>Product &amp; Craft</span><strong>{{ regProductCategory() }}{{ regCraftTechnique() ? ' • ' + regCraftTechnique() : '' }}</strong></div>
                          @if (regBankAccount()) {
                            <div><span>Settlement</span><strong>A/C ••••{{ regBankAccount().slice(-4) }} ({{ regIfsc() }})</strong></div>
                          }
                          <div><span>Documents</span><strong>{{ uploadedCount() }} file(s) attached</strong></div>
                        </div>
                      </div>

                      <label class="auth-remember auth-remember--consent">
                        <input
                          type="checkbox"
                          [checked]="signupConsent()"
                          (change)="signupConsent.set($any($event.target).checked)"
                        />
                        <span>I accept the ODOP Terms &amp; Conditions and Privacy Policy.</span>
                      </label>

                      @if (stepError()) {
                        <span class="auth-error" role="alert">{{ stepError() }}</span>
                      }

                      <div class="reg-nav-row">
                        <button type="button" class="reg-back-btn" (click)="saveBusinessEntry(); businessScreen.set('biz-info')">
                          <span>+ Save &amp; Add Another</span>
                        </button>
                        <button type="button" class="login-button" [disabled]="loading()" (click)="submitRegistration()">
                          <span>{{ loading() ? 'Submitting...' : 'Submit Registration' }}</span>
                          @if (!loading()) {
                            <lucide-icon class="arrow-icon" [img]="ArrowRight" [size]="18" aria-hidden="true" />
                          }
                        </button>
                      </div>
                    }
                  </div>
                }
              }
            </div>
          </div>
        </section>
      </div>
    </main>
  `,
})
export class SellerLoginComponent implements AfterViewInit, OnDestroy {
  readonly auth = inject(SellerAuthService)
  private readonly router = inject(Router)
  private readonly location = inject(Location)

  @ViewChild('authShell') authShellRef!: ElementRef<HTMLElement>
  @ViewChild('visualPanel') visualPanelRef!: ElementRef<HTMLElement>
  @ViewChild('authPanel') authPanelRef!: ElementRef<HTMLElement>
  @ViewChild('clipPathEl') clipPathRef!: ElementRef<SVGPathElement>
  @ViewChild('loginImg') loginImgRef!: ElementRef<HTMLElement>
  @ViewChild('signupImg') signupImgRef!: ElementRef<HTMLElement>
  @ViewChild('loginFormEl') loginFormRef!: ElementRef<HTMLElement>
  @ViewChild('signupFormEl') signupFormRef!: ElementRef<HTMLElement>

  readonly ArrowLeft = ArrowLeft
  readonly ArrowRight = ArrowRight
  readonly Building2 = Building2
  readonly Check = Check
  readonly CheckCircle2 = CheckCircle2
  readonly Eye = Eye
  readonly EyeOff = EyeOff
  readonly FileUp = FileUp
  readonly Lock = Lock
  readonly Mail = Mail
  readonly Phone = Phone
  readonly ShieldCheck = ShieldCheck
  readonly Trash2 = Trash2
  readonly User = User

  readonly categories = STAKEHOLDER_CATEGORIES
  readonly districts = ODISHA_DISTRICTS
  readonly productCategories = ODOP_PRODUCT_CATEGORIES
  readonly regSteps = REG_STEPS

  readonly authMode = signal<AuthMode>(this.router.url.includes('/register') ? 'signup' : 'login')
  readonly loginMethod = signal<LoginMethod>('password')

  // Login state
  readonly loginIdentifier = signal('')
  readonly loginPassword = signal('')
  readonly rememberMe = signal(false)
  readonly showPassword = signal(false)
  readonly loginSubmitted = signal(false)
  readonly loading = signal(false)

  readonly loginIdentifierValid = computed(() => this.loginIdentifier().trim().length >= 5)
  readonly loginPasswordValid = computed(() => this.loginPassword().trim().length >= 4)

  // Registration 2-tab, 8-screen state
  readonly regTab = signal<'seller' | 'business'>('seller')
  readonly sellerScreen = signal<'stakeholder' | 'personal' | 'otp' | 'verified' | 'identity'>('stakeholder')
  readonly sellerCompleted = signal(false)
  readonly businessScreen = signal<'biz-info' | 'biz-location' | 'biz-docs' | 'review'>('biz-info')
  readonly otpChallengeId = signal<string | null>(null)
  readonly otpStatus = signal<'idle' | 'requesting' | 'sent' | 'verifying' | 'verified'>('idle')
  readonly otpError = signal<string | null>(null)
  readonly resendCountdown = signal(0)
  private resendTimer: ReturnType<typeof setInterval> | null = null
  private registrationSubmitTimer: ReturnType<typeof setTimeout> | null = null
  private loginNavigationTimer: ReturnType<typeof setTimeout> | null = null
  readonly regStep = signal<1 | 2 | 3 | 4 | 5 | 6>(1)
  readonly selectedCategory = signal<RegistrationCategoryId | null>(null)
  readonly signupName = signal('')
  readonly signupMobile = signal('')
  readonly signupEmail = signal('')
  readonly regOtp = signal('')
  readonly regPan = signal('')
  readonly regAadhaar = signal('')
  readonly regPinCode = signal('')
  readonly regBusinessName = signal('')
  readonly regEntityType = signal('')
  readonly businesses = signal<
    Array<{
      name: string
      entityType: string
      district: string
      productCategory: string
      block: string
      village: string
      pinCode: string
      address: string
      craftTechnique: string
      artisanId: string
      giProduct: string
    }>
  >([])
  readonly editingBusinessIdx = signal<number | null>(null)
  readonly showCraftFields = computed(() => {
    const cat = this.selectedCategory()
    return cat !== 'wholesaler' && cat !== 'exporter'
  })
  readonly entityTypes = [
    'Individual / Sole Proprietor',
    'Self-Help Group (SHG)',
    'Cooperative Society',
    'Producer Group / FPO',
    'MSME / Udyam',
    'Partnership / Pvt. Ltd.',
    'Other Eligible Producer Entity',
  ]
  readonly showEntityType = computed(() => {
    const cat = this.selectedCategory()
    return cat === 'shg' || cat === 'manufacturer' || cat === 'wholesaler' || cat === 'exporter' || cat === 'other'
  })
  readonly regDistrict = signal('')
  readonly regProductCategory = signal('')
  readonly regBlock = signal('')
  readonly regCluster = signal('')
  readonly regVillage = signal('')
  readonly regArtisanId = signal('')
  readonly regCraftTechnique = signal('')
  readonly regGiProduct = signal('')
  readonly regAddress = signal('')
  readonly regBankHolder = signal('')
  readonly regBankAccount = signal('')
  readonly regIfsc = signal('')
  readonly regUpiId = signal('')
  readonly uploadedDocs = signal<Record<string, string>>({})
  readonly signupConsent = signal(false)
  readonly stepError = signal<string | null>(null)
  readonly regSubmittedAppId = signal<string | null>(null)

  readonly currentCategoryConfig = computed(
    () => this.categories.find((c) => c.id === this.selectedCategory()) ?? this.categories[0]
  )
  readonly uploadedCount = computed(() => Object.keys(this.uploadedDocs()).length)

  readonly signupNameValid = computed(() => this.signupName().trim().length >= 2)
  readonly signupMobileValid = computed(() => /^[6-9]\d{9}$/.test(this.signupMobile().trim()))
  readonly signupEmailValid = computed(() => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.signupEmail().trim()))

  private masterTl: gsap.core.Timeline | null = null
  private ambientTween: gsap.core.Tween | null = null
  private readonly motionState = { progress: 0 }
  private routeSub: Subscription | null = null

  ngAfterViewInit(): void {
    this.buildMasterTimeline()
    const initialProgress = this.authMode() === 'signup' ? 1 : 0
    this.masterTl?.progress(initialProgress).pause()
    this.motionState.progress = initialProgress
    this.applyProgress(initialProgress)
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const loginImg = this.loginImgRef?.nativeElement
    if (!reduceMotion && loginImg) {
      this.ambientTween = gsap.to(loginImg, {
        y: -6,
        duration: 18,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      })
    }
    this.routeSub = this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => {
        const next: AuthMode = e.urlAfterRedirects.includes('/register') ? 'signup' : 'login'
        if (this.authMode() !== next) {
          this.switchMode(next)
        }
      })
  }

  ngOnDestroy(): void {
    this.routeSub?.unsubscribe()
    if (this.resendTimer !== null) clearInterval(this.resendTimer)
    if (this.registrationSubmitTimer !== null) clearTimeout(this.registrationSubmitTimer)
    if (this.loginNavigationTimer !== null) clearTimeout(this.loginNavigationTimer)
    this.ambientTween?.kill()
    this.masterTl?.kill()
  }

  categoryIcon(id: RegistrationCategoryId) {
    switch (id) {
      case 'artisan':
        return Palette
      case 'weaver':
        return Scissors
      case 'craftsman':
        return Hammer
      case 'manufacturer':
        return Building2
      case 'wholesaler':
        return Truck
      case 'exporter':
        return Globe
      case 'shg':
        return Users
      default:
        return Store
    }
  }

  private buildMasterTimeline(): void {
    this.masterTl = gsap.timeline({ paused: true })
    this.masterTl.to(this.motionState, {
      progress: 1,
      duration: 0.85,
      ease: 'power3.inOut',
      onUpdate: () => this.applyProgress(this.motionState.progress),
    })
  }

  private applyProgress(p: number): void {
    const shell = this.authShellRef?.nativeElement
    const visual = this.visualPanelRef?.nativeElement
    const authPane = this.authPanelRef?.nativeElement
    const clipPath = this.clipPathRef?.nativeElement
    const loginImg = this.loginImgRef?.nativeElement
    const signupImg = this.signupImgRef?.nativeElement
    const loginForm = this.loginFormRef?.nativeElement
    const signupForm = this.signupFormRef?.nativeElement

    if (!shell || !visual || !authPane || !loginImg || !signupImg || !loginForm || !signupForm) return

    const isMobile = window.innerWidth <= 900
    if (isMobile) {
      gsap.set([visual, authPane], { clearProps: 'x,left,width,clipPath,transform' })
      gsap.set(loginImg, { opacity: 1 - p })
      gsap.set(signupImg, { opacity: p })
      gsap.set(loginForm, { opacity: Math.max(0, 1 - p * 2.5), y: -8 * p })
      gsap.set(signupForm, { opacity: Math.max(0, (p - 0.3) / 0.7), y: 8 * (1 - p) })
      return
    }

    const visualDist = shell.clientWidth - visual.offsetWidth
    const authDist = shell.clientWidth - authPane.offsetWidth

    if (clipPath) {
      const r = 0.045
      const tlX = (0.12 * p).toFixed(4)
      const trX = 1.0
      const brX = (0.88 + 0.12 * p).toFixed(4)
      const blX = 0.0
      const d = [
        `M ${(Number(tlX) + r).toFixed(4)},0`,
        `L ${(trX - r).toFixed(4)},0`,
        `Q ${trX},0 ${(trX - 0.008 * (1 - p)).toFixed(4)},${r}`,
        `L ${(Number(brX) + 0.008 * (1 - p)).toFixed(4)},${(1 - r).toFixed(4)}`,
        `Q ${brX},1 ${(Number(brX) - r).toFixed(4)},1`,
        `L ${(blX + r).toFixed(4)},1`,
        `Q ${blX},1 ${(blX + 0.008 * p).toFixed(4)},${(1 - r).toFixed(4)}`,
        `L ${(Number(tlX) - 0.008 * p).toFixed(4)},${r}`,
        `Q ${tlX},0 ${(Number(tlX) + r).toFixed(4)},0 Z`,
      ].join(' ')
      clipPath.setAttribute('d', d)
    }

    gsap.set([visual, authPane], { clearProps: 'x,transform' })
    gsap.set(loginImg, { opacity: 1 })
    gsap.set(signupImg, { opacity: 0 })

    const loginOpacity = Math.max(0, 1 - p * 2.8)
    const signupOpacity = Math.min(1, Math.max(0, (p - 0.35) / 0.55))

    gsap.set(loginForm, { opacity: loginOpacity, x: -16 * p, force3D: true })
    gsap.set(signupForm, { opacity: signupOpacity, x: 16 * (1 - p), force3D: true })
  }

  continueToBusinessTab(): void {
    if (!this.selectedCategory()) {
      this.stepError.set('Please select a stakeholder category.')
      return
    }
    if (!this.signupNameValid() || !this.signupMobileValid() || !this.signupEmailValid()) {
      this.stepError.set('Please enter your name, valid 10-digit mobile number, and email address.')
      return
    }
    if (this.regOtp().length !== 6) {
      this.stepError.set('Please enter the 6-digit OTP to verify your contact details.')
      return
    }
    this.stepError.set(null)
    this.regTab.set('business')
  }

  saveBusinessEntry(): void {
    if (!this.regDistrict() || !this.regProductCategory()) {
      this.stepError.set('Please select at least a district and product category before saving.')
      return
    }
    const entry = {
      name: this.regBusinessName().trim(),
      entityType: this.regEntityType(),
      district: this.regDistrict(),
      productCategory: this.regProductCategory(),
      block: this.regBlock().trim(),
      village: this.regVillage().trim(),
      pinCode: this.regPinCode().trim(),
      address: this.regAddress().trim(),
      craftTechnique: this.regCraftTechnique().trim(),
      artisanId: this.regArtisanId().trim(),
      giProduct: this.regGiProduct().trim(),
    }
    const idx = this.editingBusinessIdx()
    if (idx !== null) {
      this.businesses.update((list) => list.map((b, i) => (i === idx ? entry : b)))
      this.editingBusinessIdx.set(null)
    } else {
      this.businesses.update((list) => [...list, entry])
    }
    this.clearCurrentBusinessForm()
    this.stepError.set(null)
  }

  editBusinessEntry(index: number): void {
    const biz = this.businesses()[index]
    if (!biz) return
    this.editingBusinessIdx.set(index)
    this.regBusinessName.set(biz.name)
    this.regEntityType.set(biz.entityType)
    this.regDistrict.set(biz.district)
    this.regProductCategory.set(biz.productCategory)
    this.regBlock.set(biz.block)
    this.regVillage.set(biz.village)
    this.regPinCode.set(biz.pinCode)
    this.regAddress.set(biz.address)
    this.regCraftTechnique.set(biz.craftTechnique)
    this.regArtisanId.set(biz.artisanId)
    this.regGiProduct.set(biz.giProduct)
  }

  removeBusinessEntry(index: number): void {
    this.businesses.update((list) => list.filter((_, i) => i !== index))
    if (this.editingBusinessIdx() === index) {
      this.editingBusinessIdx.set(null)
      this.clearCurrentBusinessForm()
    }
  }

  startNewBusinessEntry(): void {
    this.editingBusinessIdx.set(null)
    this.clearCurrentBusinessForm()
  }

  private clearCurrentBusinessForm(): void {
    this.regBusinessName.set('')
    this.regEntityType.set('')
    this.regDistrict.set('')
    this.regProductCategory.set('')
    this.regBlock.set('')
    this.regVillage.set('')
    this.regPinCode.set('')
    this.regAddress.set('')
    this.regCraftTechnique.set('')
    this.regArtisanId.set('')
    this.regGiProduct.set('')
  }

  onMobileInput(val: string): void {
    const clean = val.replace(/\D/g, '').slice(0, 10)
    if (clean !== this.signupMobile()) {
      this.signupMobile.set(clean)
      this.otpStatus.set('idle')
      this.otpChallengeId.set(null)
      this.regOtp.set('')
      this.otpError.set(null)
    }
  }

  requestRegistrationOtp(): void {
    if (!this.signupNameValid() || !this.signupMobileValid() || !this.signupEmailValid()) {
      this.stepError.set('Please enter your name, valid 10-digit mobile number, and email address.')
      return
    }
    if (this.otpStatus() === 'requesting') return
    this.stepError.set(null)
    this.otpError.set(null)
    this.otpStatus.set('requesting')
    this.auth.requestOtp(this.signupMobile()).subscribe({
      next: (res) => {
        this.otpChallengeId.set(res.challengeId)
        this.otpStatus.set('sent')
        this.regOtp.set('')
        this.sellerScreen.set('otp')
        this.startResendTimer(res.resendAfterSeconds)
      },
      error: (err: Error) => {
        this.otpStatus.set('idle')
        this.stepError.set(err.message || 'Unable to send OTP right now.')
      },
    })
  }

  verifyRegistrationOtp(): void {
    const challengeId = this.otpChallengeId()
    if (!challengeId || this.regOtp().length !== 6 || this.otpStatus() === 'verifying') return
    this.otpError.set(null)
    this.otpStatus.set('verifying')
    this.auth.verifyOtpChallenge(challengeId, this.regOtp()).subscribe({
      next: (res) => {
        if (res.verified) {
          this.otpStatus.set('verified')
          this.sellerScreen.set('verified')
        } else {
          this.otpStatus.set('sent')
          this.otpError.set(res.message || 'Incorrect OTP. Please try again.')
        }
      },
      error: (err: Error) => {
        this.otpStatus.set('sent')
        this.otpError.set(err.message || 'Verification failed. Please try again.')
      },
    })
  }

  resendRegistrationOtp(): void {
    const challengeId = this.otpChallengeId()
    if (!challengeId || this.resendCountdown() > 0 || this.otpStatus() === 'requesting') return
    this.otpError.set(null)
    this.otpStatus.set('requesting')
    this.auth.resendOtp(challengeId).subscribe({
      next: (res) => {
        this.otpChallengeId.set(res.challengeId)
        this.otpStatus.set('sent')
        this.regOtp.set('')
        this.startResendTimer(res.resendAfterSeconds)
      },
      error: (err: Error) => {
        this.otpStatus.set('sent')
        this.otpError.set(err.message || 'Unable to resend OTP.')
      },
    })
  }

  changeMobileNumber(): void {
    this.otpStatus.set('idle')
    this.otpChallengeId.set(null)
    this.regOtp.set('')
    this.otpError.set(null)
    this.sellerScreen.set('personal')
  }

  private startResendTimer(seconds: number): void {
    if (this.resendTimer !== null) clearInterval(this.resendTimer)
    this.resendCountdown.set(seconds)
    this.resendTimer = setInterval(() => {
      const next = this.resendCountdown() - 1
      if (next <= 0) {
        this.resendCountdown.set(0)
        if (this.resendTimer !== null) {
          clearInterval(this.resendTimer)
          this.resendTimer = null
        }
      } else {
        this.resendCountdown.set(next)
      }
    }, 1000)
  }

  onOtpValueChange(value: string): void {
    this.regOtp.set(value)
    this.otpError.set(null)
  }

  onRegistrationOtpInput(event: Event): void {
    const input = event.target as HTMLInputElement
    const sanitizedValue = input.value.replace(/\D/g, '').slice(0, 6)
    input.value = sanitizedValue
    this.regOtp.set(sanitizedValue)
    this.stepError.set(null)
  }

  switchMode(next: AuthMode): void {
    if (this.authMode() === next) return
    const visual = this.visualPanelRef?.nativeElement
    const authPane = this.authPanelRef?.nativeElement
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isMobile = window.innerWidth <= 900

    const state = !reducedMotion && !isMobile && visual && authPane
      ? Flip.getState([visual, authPane])
      : null

    this.authMode.set(next)
    this.stepError.set(null)
    this.location.replaceState(next === 'signup' ? '/seller/register' : '/seller/login')

    if (reducedMotion) {
      this.masterTl?.progress(next === 'signup' ? 1 : 0)
      return
    }

    if (state) {
      requestAnimationFrame(() => {
        Flip.from(state, {
          duration: 0.9,
          ease: 'power3.inOut',
          absolute: false,
          scale: false,
          clearProps: 'transform',
        })
      })
    }

    if (next === 'signup') {
      this.masterTl?.play()
    } else {
      this.masterTl?.reverse()
    }
  }

  nextRegStep(): void {
    this.stepError.set(null)
    const step = this.regStep()
    if (step === 1 && !this.selectedCategory()) return
    if (step === 2) {
      if (!this.signupNameValid() || !this.signupMobileValid() || !this.signupEmailValid()) {
        this.stepError.set('Please enter a valid name, 10-digit mobile number and email address.')
        return
      }
    }
    if (step === 3 && !/^\d{6}$/.test(this.regOtp())) {
      this.stepError.set('Please enter a 6-digit verification code.')
      return
    }
    if (step === 4 && (!this.regDistrict() || !this.regProductCategory())) {
      this.stepError.set('Please select your district and product category.')
      return
    }
    if (step === 5) {
      const missingReq = this.currentCategoryConfig().documents.some(
        (d) => d.required && !this.uploadedDocs()[d.id]
      )
      if (missingReq) {
        this.stepError.set('Please upload all required documents to continue.')
        return
      }
    }
    if (step < 6) {
      this.regStep.set((step + 1) as 1 | 2 | 3 | 4 | 5 | 6)
    }
  }

  prevRegStep(): void {
    this.stepError.set(null)
    const step = this.regStep()
    if (step > 1) {
      this.regStep.set((step - 1) as 1 | 2 | 3 | 4 | 5 | 6)
    }
  }

  onFileSelected(docId: string, event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0]
    if (!file) return
    this.uploadedDocs.update((prev) => ({ ...prev, [docId]: file.name }))
    this.stepError.set(null)
  }

  removeDoc(docId: string): void {
    this.uploadedDocs.update((prev) => {
      const next = { ...prev }
      delete next[docId]
      return next
    })
  }

  submitRegistration(): void {
    if (!this.signupConsent()) {
      this.stepError.set('Please accept the Terms & Conditions and Privacy Policy.')
      return
    }
    this.loading.set(true)
    this.registrationSubmitTimer = setTimeout(() => {
      this.registrationSubmitTimer = null
      this.loading.set(false)
      const refId = `ODOP-${Math.floor(100000 + Math.random() * 900000)}`
      this.regSubmittedAppId.set(refId)
      this.auth.recordSubmittedApplication({
        referenceId: refId,
        applicantName: this.signupName().trim() || 'Applicant',
        category: this.currentCategoryConfig().label,
        mobile: this.signupMobile().trim(),
        status: 'pending_review',
      })
    }, 350)
  }

  resetAndReturnToLogin(): void {
    this.regSubmittedAppId.set(null)
    this.regStep.set(1)
    this.switchMode('login')
  }

  onLoginSubmit(event: Event): void {
    event.preventDefault()
    this.loginSubmitted.set(true)
    const needsPass = this.loginMethod() === 'password'
    if (!this.loginIdentifierValid() || (needsPass && !this.loginPasswordValid()) || this.loading()) return

    this.loading.set(true)
    const val = this.loginIdentifier().trim()
    this.auth.startOtpSession({
      mode: 'login',
      fullName: '',
      method: val.includes('@') ? 'email' : 'mobile',
      contactValue: val,
    })
    this.loginNavigationTimer = setTimeout(() => {
      this.loginNavigationTimer = null
      this.loading.set(false)
      void this.router.navigate(['/seller/verify'])
    }, 250)
  }

  onSocialLogin(_provider: 'google' | 'apple'): void {
    this.auth.startOtpSession({
      mode: 'login',
      fullName: '',
      method: 'email',
      contactValue: 'seller@odop-odisha.in',
    })
    void this.router.navigate(['/seller/verify'])
  }
}
