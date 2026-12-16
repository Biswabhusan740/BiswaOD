import { CurrencyPipe } from '@angular/common'
import { ChangeDetectionStrategy, Component, CUSTOM_ELEMENTS_SCHEMA, computed, inject, signal } from '@angular/core'
import { Router, RouterLink } from '@angular/router'
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  CreditCard,
  Headphones,
  Landmark,
  Lock,
  MapPin,
  Package,
  Pencil,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Star,
  Tag,
  Trash2,
  Truck,
  Wallet,
  X,
} from 'lucide-angular'
import { CheckoutAddress, CheckoutService } from '../../shared/services/checkout.service'

type CheckoutStage = 'address' | 'summary' | 'payment' | 'success'
type PaymentMethod = 'upi' | 'card' | 'netbanking' | 'cod' | 'emi'

@Component({
  selector: 'app-checkout-page',
  standalone: true,
  imports: [CurrencyPipe, RouterLink, LucideAngularModuleProxy],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="checkout-page">
      @if (stage() !== 'success') {
        <div class="checkout-content">
        @if (stage() !== 'success') {
          <!-- 3-Step Progress Indicator -->
          <nav class="co-stepper" aria-label="Checkout progress">
            <button
              type="button"
              class="co-step"
              [class.is-active]="stage() === 'address'"
              [class.is-done]="stage() !== 'address'"
              (click)="stage.set('address')"
            >
              <span class="co-step-dot">
                @if (stage() === 'address') { 1 } @else { <lucide-icon [img]="Check" [size]="16" /> }
              </span>
              <span class="co-step-label">Address</span>
            </button>

            <span class="co-step-line" [class.is-done]="stage() !== 'address'"></span>

            <button
              type="button"
              class="co-step"
              [class.is-active]="stage() === 'summary'"
              [class.is-done]="stage() === 'payment'"
              [disabled]="stage() === 'address'"
              (click)="stage() === 'payment' && stage.set('summary')"
            >
              <span class="co-step-dot">
                @if (stage() === 'payment') { <lucide-icon [img]="Check" [size]="16" /> } @else { 2 }
              </span>
              <span class="co-step-label">Order Summary</span>
            </button>

            <span class="co-step-line" [class.is-done]="stage() === 'payment'"></span>

            <div class="co-step" [class.is-active]="stage() === 'payment'">
              <span class="co-step-dot">3</span>
              <span class="co-step-label">Payment</span>
            </div>
          </nav>
        }

        <!-- STAGE 1: DELIVERY ADDRESS (Redesigned 2-Column Layout) -->
        @if (stage() === 'address') {
          <div class="checkout-layout">
            <!-- Left Column: Delivery Address -->
            <section class="checkout-address-column" aria-labelledby="delivery-address-heading">
              <div class="co-top-bar">
                <button type="button" class="co-back-link" (click)="goBackToProduct()">
                  <lucide-icon [img]="ArrowLeft" [size]="16" aria-hidden="true" />
                  <span>Back</span>
                </button>
                <span class="co-secure-pill">
                  <lucide-icon [img]="Lock" [size]="15" aria-hidden="true" />
                  Secure Checkout
                </span>
              </div>
              <div class="co-heading-row">
                <div>
                  <h1 id="delivery-address-heading" class="co-main-heading">Delivery Address</h1>
                  <p class="co-main-subtitle">Choose a delivery address for your order.</p>
                </div>
              </div>

              <!-- Saved Addresses -->
              <div class="co-address-list" role="radiogroup" aria-label="Saved delivery addresses">
                @for (addr of checkout.addresses(); track addr.id) {
                  <div
                    class="co-address-row"
                    [class.is-selected]="checkout.selectedAddressId() === addr.id"
                    (click)="checkout.selectedAddressId.set(addr.id)"
                  >
                    <label class="co-radio-wrap" (click)="$event.stopPropagation()">
                      <input
                        type="radio"
                        name="selectedAddress"
                        [value]="addr.id"
                        [checked]="checkout.selectedAddressId() === addr.id"
                        (change)="checkout.selectedAddressId.set(addr.id)"
                      />
                      <span class="co-radio-custom" aria-hidden="true"></span>
                    </label>

                    <div class="co-address-body">
                      <div class="co-address-name-row">
                        <strong class="co-address-name">{{ addr.name }}</strong>
                        <span class="co-tag">{{ addr.tag }}</span>
                      </div>
                      <p class="co-address-text">
                        {{ addr.line }}@if (addr.street) {, {{ addr.street }}}, {{ addr.city }}, {{ addr.state }} – {{ addr.pin }}
                      </p>
                      <p class="co-address-phone">{{ addr.phone }}</p>
                    </div>

                    <div class="co-address-actions" (click)="$event.stopPropagation()">
                      <button
                        type="button"
                        class="co-action-btn is-edit"
                        (click)="openEditAddressModal(addr)"
                        [attr.aria-label]="'Edit address for ' + addr.name"
                      >
                        <lucide-icon [img]="Pencil" [size]="15" aria-hidden="true" />
                        <span>Edit</span>
                      </button>
                      <span class="co-action-sep" aria-hidden="true"></span>
                      <button
                        type="button"
                        class="co-action-btn is-delete"
                        (click)="confirmDeleteId.set(addr.id)"
                        [attr.aria-label]="'Delete address for ' + addr.name"
                      >
                        <lucide-icon [img]="Trash2" [size]="15" aria-hidden="true" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                }
              </div>

              <!-- Add New Address Button -->
              <button type="button" class="co-add-address-btn" (click)="openAddAddressModal()">
                <lucide-icon [img]="Plus" [size]="18" aria-hidden="true" />
                <span>Add New Address</span>
              </button>

              <!-- Estimated Delivery -->
              <div class="co-delivery-bar">
                <div class="co-delivery-left">
                  <span class="co-delivery-icon">
                    <lucide-icon [img]="Calendar" [size]="20" aria-hidden="true" />
                  </span>
                  <div>
                    <span class="co-delivery-label">Estimated delivery</span>
                    <strong class="co-delivery-date">By 23 Dec, Wednesday</strong>
                  </div>
                </div>
                <span class="co-free-badge">FREE</span>
              </div>

              <!-- Primary CTA -->
              <button
                type="button"
                class="checkout-primary-button"
                [disabled]="!selectedAddress()"
                (click)="stage.set('summary')"
              >
                <span>Continue to Order Summary</span>
                <lucide-icon [img]="ArrowRight" [size]="20" aria-hidden="true" />
              </button>
            </section>

            <!-- Right Column: Unified Order Summary -->
            <aside class="checkout-summary-column" aria-label="Order Summary">
              <div class="co-summary-card">
                <button
                  type="button"
                  class="co-summary-header"
                  (click)="summaryExpanded.set(!summaryExpanded())"
                  [attr.aria-expanded]="summaryExpanded()"
                >
                  <span class="co-summary-title">
                    Order Summary
                    <span class="co-summary-count">({{ item().qty }} {{ item().qty === 1 ? 'Item' : 'Items' }})</span>
                  </span>
                  <lucide-icon
                    [img]="summaryExpanded() ? ChevronUp : ChevronDown"
                    [size]="20"
                    aria-hidden="true"
                  />
                </button>

                @if (summaryExpanded()) {
                  <div class="co-summary-products">
                    <div class="co-summary-product-row">
                      <img [src]="item().image" [alt]="item().title" class="co-summary-thumb" />
                      <div class="co-summary-product-info">
                        <h3 class="co-summary-product-name">{{ item().title }}</h3>
                        <p class="co-summary-product-qty">Qty: {{ item().qty }}</p>
                      </div>
                      <div class="co-summary-product-price">
                        <span class="co-sp-current">{{ item().price * item().qty | currency:'INR':'symbol':'1.0-0' }}</span>
                        @if (totalMrp() > totalPayable()) {
                          <span class="co-sp-mrp">{{ totalMrp() | currency:'INR':'symbol':'1.0-0' }}</span>
                          <span class="co-sp-off">{{ discountPct() }}% OFF</span>
                        }
                      </div>
                    </div>
                  </div>
                }

                <div class="co-summary-divider"></div>

                <div class="co-price-details">
                  <h2 class="co-price-heading">Price Details</h2>
                  <div class="co-price-row">
                    <span>Total MRP ({{ item().qty }} {{ item().qty === 1 ? 'Item' : 'Items' }})</span>
                    <span>{{ totalMrp() | currency:'INR':'symbol':'1.0-0' }}</span>
                  </div>
                  @if (totalDiscount() > 0) {
                    <div class="co-price-row">
                      <span>Discount</span>
                      <span class="co-green">−{{ totalDiscount() | currency:'INR':'symbol':'1.0-0' }}</span>
                    </div>
                  }
                  <div class="co-price-row">
                    <span>Delivery</span>
                    <span class="co-green">FREE</span>
                  </div>
                  @if (couponDiscount() > 0) {
                    <div class="co-price-row">
                      <span>Coupon ({{ appliedCoupon() }})</span>
                      <span class="co-green">−{{ couponDiscount() | currency:'INR':'symbol':'1.0-0' }}</span>
                    </div>
                  }
                </div>

                <div class="co-coupon-box">
                  <button type="button" class="co-coupon-toggle" (click)="couponOpen.set(!couponOpen())">
                    <span class="co-coupon-title">
                      <lucide-icon [img]="Tag" [size]="16" aria-hidden="true" />
                      Apply Coupon Code
                    </span>
                    <lucide-icon [img]="couponOpen() ? ChevronUp : ChevronDown" [size]="18" aria-hidden="true" />
                  </button>
                  @if (couponOpen()) {
                    <div class="co-coupon-row">
                      <input
                        type="text"
                        [value]="couponInput"
                        (input)="couponInput = $any($event.target).value"
                        placeholder="Enter coupon code (ODOP10, ODOP100)"
                      />
                      <button type="button" class="co-coupon-apply" (click)="applyCoupon()">Apply</button>
                    </div>
                    @if (couponMsg()) {
                      <p class="co-coupon-msg" [class.is-err]="couponError()">{{ couponMsg() }}</p>
                    }
                  }
                </div>

                <div class="co-total-amount-box">
                  <span class="co-total-label">Total Amount</span>
                  <span class="co-total-value">{{ totalPayable() | currency:'INR':'symbol':'1.0-0' }}</span>
                </div>

                @if (totalDiscount() > 0) {
                  <div class="co-savings-bar">
                    <lucide-icon [img]="Tag" [size]="16" aria-hidden="true" />
                    <span>You save {{ totalDiscount() | currency:'INR':'symbol':'1.0-0' }} on this order</span>
                  </div>
                }
              </div>
            </aside>
          </div>

          <!-- Bottom Assistance Section -->
          <footer class="co-assistance-strip" aria-label="Checkout assurances">
            <div class="co-assist-item">
              <lucide-icon [img]="ShieldCheck" [size]="30" class="co-assist-icon" aria-hidden="true" />
              <div>
                <strong>Secure Checkout</strong>
                <span>Your data is protected</span>
              </div>
            </div>
            <span class="co-assist-sep" aria-hidden="true"></span>
            <div class="co-assist-item">
              <lucide-icon [img]="Package" [size]="30" class="co-assist-icon" aria-hidden="true" />
              <div>
                <strong>Easy Returns</strong>
                <span>Hassle-free process</span>
              </div>
            </div>
            <span class="co-assist-sep" aria-hidden="true"></span>
            <div class="co-assist-item">
              <lucide-icon [img]="Headphones" [size]="30" class="co-assist-icon" aria-hidden="true" />
              <div>
                <strong>Need Help?</strong>
                <span>Contact our support team</span>
              </div>
            </div>
          </footer>
        }

        <!-- STAGE 2: ORDER SUMMARY -->
        @if (stage() === 'summary') {
          <div class="checkout-layout">
            <section class="checkout-address-column">
              <div class="co-top-bar">
                <button type="button" class="co-back-link" (click)="stage.set('address')">
                  <lucide-icon [img]="ArrowLeft" [size]="16" aria-hidden="true" />
                  <span>Back to Address</span>
                </button>
                <span class="co-secure-pill">
                  <lucide-icon [img]="Lock" [size]="15" aria-hidden="true" />
                  Secure Checkout
                </span>
              </div>
              <div class="co-heading-row">
                <div>
                  <h1 class="co-main-heading">Review your Order</h1>
                  <p class="co-main-subtitle">Verify your delivery address and item quantity before payment.</p>
                </div>
              </div>

              @if (selectedAddress(); as addr) {
                <div class="co-summary-address-card">
                  <div>
                    <span class="co-deliver-label">Deliver to</span>
                    <div class="co-address-name-row">
                      <strong class="co-address-name">{{ addr.name }}</strong>
                      <span class="co-tag">{{ addr.tag }}</span>
                    </div>
                    <p class="co-address-text">{{ addr.line }}, {{ addr.city }}, {{ addr.state }} – {{ addr.pin }}</p>
                    <p class="co-address-phone">{{ addr.phone }}</p>
                  </div>
                  <button type="button" class="co-link-btn" (click)="stage.set('address')">Change</button>
                </div>
              }

              <div class="co-review-product-card">
                <img [src]="item().image" [alt]="item().title" class="co-review-thumb" />
                <div class="co-review-info">
                  <span class="co-seller">{{ item().sellerName }}</span>
                  <h3 class="co-product-title">{{ item().title }}</h3>
                  <p class="co-variant">{{ item().material }} · Free Size</p>
                  <div class="co-rating">
                    <lucide-icon [img]="Star" [size]="14" />
                    <span>{{ item().rating }} ({{ item().reviewCount }})</span>
                  </div>
                  <div class="co-price-line">
                    <strong class="co-price">{{ item().price | currency:'INR':'symbol':'1.0-0' }}</strong>
                    @if (item().originalPrice > item().price) {
                      <span class="co-mrp">{{ item().originalPrice | currency:'INR':'symbol':'1.0-0' }}</span>
                      <span class="co-off">{{ discountPct() }}% OFF</span>
                    }
                  </div>
                  <div class="co-qty-row">
                    <div class="co-qty-box">
                      <button type="button" (click)="updateQty(-1)" [disabled]="item().qty <= 1">−</button>
                      <span>Qty: {{ item().qty }}</span>
                      <button type="button" (click)="updateQty(1)">+</button>
                    </div>
                    <span class="co-free-text">Free delivery</span>
                  </div>
                </div>
              </div>

              <div class="co-delivery-bar">
                <div class="co-delivery-left">
                  <span class="co-delivery-icon">
                    <lucide-icon [img]="Truck" [size]="20" aria-hidden="true" />
                  </span>
                  <div>
                    <span class="co-delivery-label">Estimated delivery</span>
                    <strong class="co-delivery-date">By 23 Dec, Wednesday</strong>
                  </div>
                </div>
                <span class="co-free-badge">FREE</span>
              </div>
            </section>

            <aside class="checkout-summary-column">
              <div class="co-summary-card">
                <h2 class="co-price-heading">Price Details</h2>
                <div class="co-price-details">
                  <div class="co-price-row">
                    <span>Total MRP</span>
                    <span>{{ totalMrp() | currency:'INR':'symbol':'1.0-0' }}</span>
                  </div>
                  @if (totalDiscount() > 0) {
                    <div class="co-price-row">
                      <span>Discount</span>
                      <span class="co-green">−{{ totalDiscount() | currency:'INR':'symbol':'1.0-0' }}</span>
                    </div>
                  }
                  <div class="co-price-row">
                    <span>Delivery</span>
                    <span class="co-green">FREE</span>
                  </div>
                  <div class="co-price-row">
                    <span>Coupon</span>
                    @if (couponDiscount() > 0) {
                      <span class="co-green">{{ appliedCoupon() }} (−{{ couponDiscount() | currency:'INR':'symbol':'1.0-0' }})</span>
                    } @else {
                      <span style="color: #8C7368;">Not applied</span>
                    }
                  </div>
                </div>

                <div class="co-total-amount-box">
                  <span class="co-total-label">Total Amount</span>
                  <span class="co-total-value">{{ totalPayable() | currency:'INR':'symbol':'1.0-0' }}</span>
                </div>

                @if (totalDiscount() > 0) {
                  <div class="co-savings-bar">
                    <lucide-icon [img]="Tag" [size]="16" aria-hidden="true" />
                    <span>You save {{ totalDiscount() | currency:'INR':'symbol':'1.0-0' }} on this order</span>
                  </div>
                }

                <button
                  type="button"
                  class="checkout-primary-button"
                  style="margin-top: 18px;"
                  (click)="stage.set('payment')"
                >
                  <span>Continue to Payment</span>
                  <lucide-icon [img]="ArrowRight" [size]="20" aria-hidden="true" />
                </button>
              </div>
            </aside>
          </div>
        }

        <!-- STAGE 3: COMPLETE PAYMENT (3-Column Interactive Layout) -->
        @if (stage() === 'payment') {
          <div class="co-payment-wrap">
            <div class="co-top-bar">
              <button type="button" class="co-back-link" (click)="stage.set('summary')">
                <lucide-icon [img]="ArrowLeft" [size]="16" />
                <span>Back to Order Summary</span>
              </button>
              <span class="co-secure-pill">
                <lucide-icon [img]="Lock" [size]="15" />
                100% Secure Payment
              </span>
            </div>
            <div class="co-heading-row" style="margin-bottom: 18px;">
              <div>
                <h1 class="co-main-heading">Complete Payment</h1>
                <p class="co-main-subtitle">Choose a payment method that works best for you.</p>
              </div>
            </div>

            <div class="co-payment-grid">
              <div class="co-pay-nav">
                <button
                  type="button"
                  class="co-pay-nav-item"
                  [class.is-active]="paymentMethod() === 'upi'"
                  (click)="paymentMethod.set('upi')"
                >
                  <lucide-icon [img]="Smartphone" [size]="18" />
                  <div>
                    <strong>UPI</strong>
                    <span>Pay using any UPI app</span>
                  </div>
                </button>
                <button
                  type="button"
                  class="co-pay-nav-item"
                  [class.is-active]="paymentMethod() === 'card'"
                  (click)="paymentMethod.set('card')"
                >
                  <lucide-icon [img]="CreditCard" [size]="18" />
                  <div>
                    <strong>Credit / Debit Card</strong>
                    <span>Visa, Mastercard, RuPay</span>
                  </div>
                </button>
                <button
                  type="button"
                  class="co-pay-nav-item"
                  [class.is-active]="paymentMethod() === 'netbanking'"
                  (click)="paymentMethod.set('netbanking')"
                >
                  <lucide-icon [img]="Landmark" [size]="18" />
                  <div>
                    <strong>Net Banking</strong>
                    <span>Pay through your bank</span>
                  </div>
                </button>
                <button
                  type="button"
                  class="co-pay-nav-item"
                  [class.is-active]="paymentMethod() === 'cod'"
                  (click)="paymentMethod.set('cod')"
                >
                  <lucide-icon [img]="Wallet" [size]="18" />
                  <div>
                    <strong>Cash on Delivery</strong>
                    <span>Pay when your order arrives</span>
                  </div>
                </button>
                <button
                  type="button"
                  class="co-pay-nav-item"
                  [class.is-active]="paymentMethod() === 'emi'"
                  (click)="paymentMethod.set('emi')"
                >
                  <lucide-icon [img]="Building2" [size]="18" />
                  <div>
                    <strong>EMI</strong>
                    <span>No Cost EMI available</span>
                  </div>
                </button>
              </div>

              <div class="co-pay-panel">
                @if (paymentMethod() === 'upi') {
                  <div class="upi-section">
                    <h3 class="upi-heading">Pay with UPI</h3>
                    <div class="upi-apps" role="radiogroup" aria-label="UPI applications">
                      <button
                        type="button"
                        class="upi-app"
                        [class.selected]="upiApp() === 'gpay'"
                        (click)="upiApp.set('gpay')"
                        role="radio"
                        [attr.aria-checked]="upiApp() === 'gpay'"
                      >
                        <span class="upi-logo-circle">
                          <img src="/assets/images/upi/google-pay.png" alt="Google Pay" />
                        </span>
                        <span class="upi-app-name">Google Pay</span>
                      </button>
                      <button
                        type="button"
                        class="upi-app"
                        [class.selected]="upiApp() === 'phonepe'"
                        (click)="upiApp.set('phonepe')"
                        role="radio"
                        [attr.aria-checked]="upiApp() === 'phonepe'"
                      >
                        <span class="upi-logo-circle">
                          <img src="/assets/images/upi/phonepe.png" alt="PhonePe" />
                        </span>
                        <span class="upi-app-name">PhonePe</span>
                      </button>
                      <button
                        type="button"
                        class="upi-app"
                        [class.selected]="upiApp() === 'paytm'"
                        (click)="upiApp.set('paytm')"
                        role="radio"
                        [attr.aria-checked]="upiApp() === 'paytm'"
                      >
                        <span class="upi-logo-circle">
                          <img src="/assets/images/upi/paytm.svg" alt="Paytm" />
                        </span>
                        <span class="upi-app-name">Paytm</span>
                      </button>
                      <button
                        type="button"
                        class="upi-app"
                        [class.selected]="upiApp() === 'bhim'"
                        (click)="upiApp.set('bhim')"
                        role="radio"
                        [attr.aria-checked]="upiApp() === 'bhim'"
                      >
                        <span class="upi-logo-circle">
                          <img src="/assets/images/upi/bhim-upi.png" alt="BHIM UPI" />
                        </span>
                        <span class="upi-app-name">BHIM UPI</span>
                      </button>
                    </div>

                    <div class="upi-divider"><span>or</span></div>
                  </div>

                  <div class="co-field">
                    <label>Enter UPI ID</label>
                    <div class="co-upi-verify-row">
                      <input type="text" [value]="upiId" (input)="upiId = $any($event.target).value; upiVerified.set(false)" placeholder="name@bank" />
                      <button type="button" class="co-coupon-apply" (click)="verifyUpiId()">Verify</button>
                    </div>
                    @if (upiVerifyMsg()) {
                      <p class="co-coupon-msg" [class.is-err]="!upiVerified()">{{ upiVerifyMsg() }}</p>
                    }
                  </div>

                  <div class="co-upi-offer-box">
                    <div class="co-upi-offer-top">
                      <div>
                        <strong>Available UPI Offer</strong>
                        <p>Get 5% OFF up to ₹250 on UPI payments</p>
                      </div>
                      <button type="button" class="co-offer-pill" (click)="upiOfferOpen.set(!upiOfferOpen())">
                        {{ upiOfferOpen() ? 'Hide' : 'View Details' }}
                      </button>
                    </div>
                    @if (upiOfferOpen()) {
                      <p class="co-upi-offer-details">
                        Valid on Google Pay, PhonePe, Paytm &amp; BHIM UPI on orders above ₹999. Instant discount applied at gateway.
                      </p>
                    }
                  </div>
                }

                @if (paymentMethod() === 'card') {
                  <h3>Credit / Debit Card</h3>
                  <p class="co-pay-sub">Visa, Mastercard, RuPay &amp; Maestro supported</p>
                  <div class="co-field">
                    <label>Card Number</label>
                    <input type="text" [value]="cardNumber" (input)="cardNumber = $any($event.target).value" placeholder="XXXX XXXX XXXX XXXX" maxlength="19" />
                  </div>
                  <div class="co-form-grid">
                    <div class="co-field">
                      <label>Valid Thru</label>
                      <input type="text" [value]="cardExpiry" (input)="cardExpiry = $any($event.target).value" placeholder="MM / YY" maxlength="7" />
                    </div>
                    <div class="co-field">
                      <label>CVV</label>
                      <input type="password" [value]="cardCvv" (input)="cardCvv = $any($event.target).value" placeholder="•••" maxlength="4" />
                    </div>
                  </div>
                }

                @if (paymentMethod() === 'netbanking') {
                  <h3>Net Banking</h3>
                  <p class="co-pay-sub">Select your bank to proceed securely</p>
                  <div class="co-bank-list">
                    @for (bank of ['State Bank of India', 'HDFC Bank', 'ICICI Bank', 'Axis Bank', 'Kotak Mahindra Bank']; track bank) {
                      <label class="co-bank-row" [class.is-selected]="selectedBank() === bank">
                        <input type="radio" name="bank" [checked]="selectedBank() === bank" (change)="selectedBank.set(bank)" />
                        <span>{{ bank }}</span>
                      </label>
                    }
                  </div>
                }

                @if (paymentMethod() === 'cod') {
                  <h3>Cash on Delivery</h3>
                  <p class="co-pay-sub">Pay via cash or UPI when your order is delivered.</p>
                  <div class="co-cod-box">
                    <lucide-icon [img]="CheckCircle2" [size]="20" />
                    <span>Cash on Delivery is available for PIN {{ selectedAddress()?.pin }}.</span>
                  </div>
                }

                @if (paymentMethod() === 'emi') {
                  <h3>Easy Monthly Instalments</h3>
                  <p class="co-pay-sub">No Cost EMI starting at ₹{{ Math.round(totalPayable() / 3) }}/month for 3 months.</p>
                  <div class="co-cod-box">
                    <lucide-icon [img]="CreditCard" [size]="20" />
                    <span>3 months @ 0% interest · ₹{{ Math.round(totalPayable() / 3) }}/mo</span>
                  </div>
                }

                <div class="co-pay-actions">
                  <button
                    type="button"
                    class="checkout-primary-button"
                    [disabled]="paying()"
                    (click)="placeOrder()"
                  >
                    <span>
                      @if (paying()) {
                        Processing Order...
                      } @else if (paymentMethod() === 'cod') {
                        Place Order ({{ totalPayable() | currency:'INR':'symbol':'1.0-0' }})
                      } @else {
                        Pay {{ totalPayable() | currency:'INR':'symbol':'1.0-0' }}
                      }
                    </span>
                  </button>
                  <button type="button" class="co-btn-cancel" (click)="cancelPayment()">Cancel</button>
                </div>
                @if (paymentCancelledMsg()) {
                  <div class="co-cancel-banner">
                    <span>{{ paymentCancelledMsg() }}</span>
                    <a routerLink="/women/sarees" class="co-link-btn">Continue Shopping</a>
                  </div>
                }
              </div>

              <div class="co-summary-card">
                <h2 class="co-price-heading">Price Details</h2>
                <div class="co-price-details">
                  <div class="co-price-row">
                    <span>MRP</span>
                    <span>{{ totalMrp() | currency:'INR':'symbol':'1.0-0' }}</span>
                  </div>
                  @if (totalDiscount() > 0) {
                    <div class="co-price-row">
                      <span>Discount</span>
                      <span class="co-green">−{{ totalDiscount() | currency:'INR':'symbol':'1.0-0' }}</span>
                    </div>
                  }
                  <div class="co-price-row">
                    <span>Delivery</span>
                    <span class="co-green">FREE</span>
                  </div>
                  <div class="co-price-row">
                    <span>Coupon</span>
                    @if (couponDiscount() > 0) {
                      <span class="co-green">{{ appliedCoupon() }} (−{{ couponDiscount() | currency:'INR':'symbol':'1.0-0' }})</span>
                    } @else {
                      <span style="color: #8C7368;">Not applied</span>
                    }
                  </div>
                </div>
                <div class="co-total-amount-box">
                  <span class="co-total-label">Total Amount</span>
                  <span class="co-total-value">{{ totalPayable() | currency:'INR':'symbol':'1.0-0' }}</span>
                </div>
                <p class="co-secured-note">
                  <lucide-icon [img]="ShieldCheck" [size]="16" />
                  Your payment is secured with 256-bit encryption
                </p>
              </div>
            </div>
          </div>
        }
      </div>
      }

      <!-- STAGE 4: FULL-PAGE ORDER PLACED SUCCESSFULLY -->
      @if (stage() === 'success') {
        <div class="co-success-fullpage">
          <div class="co-confetti-layer" aria-hidden="true">
            <span class="co-paper p1"></span>
            <span class="co-paper p2"></span>
            <span class="co-paper p3"></span>
            <span class="co-paper p4"></span>
            <span class="co-paper p5"></span>
            <span class="co-paper p6"></span>
            <span class="co-paper p7"></span>
            <span class="co-paper p8"></span>
          </div>

          <div class="co-success-inner">
            <div class="co-green-tick-wrap" aria-hidden="true">
              <svg viewBox="0 0 100 100" width="124" height="124">
                <circle class="co-green-ring" cx="50" cy="50" r="42" fill="none" stroke="#22A03D" stroke-width="3" />
                <circle class="co-green-circle" cx="50" cy="50" r="38" fill="#22A03D" />
                <path
                  class="co-green-check"
                  d="M32 51 L44 63 L69 38"
                  fill="none"
                  stroke="#FFFFFF"
                  stroke-width="6.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </div>

            <h1 class="co-open-title">Order Placed Successfully!</h1>
            <p class="co-open-sub">Thank you for shopping with ODOP Odisha.</p>

            <div class="co-order-id">
              <span>Order ID: <strong>{{ orderId() }}</strong></span>
              <button type="button" (click)="copyOrderId()" title="Copy Order ID">
                <lucide-icon [img]="Copy" [size]="15" />
              </button>
            </div>

            <section class="confirmation-details">
              <!-- Purchased products -->
              <div class="ordered-products">
                <article class="product-row">
                  <img class="product-image" [src]="item().image" [alt]="item().title" />
                  <div class="product-info">
                    <h3>{{ item().title }}</h3>
                    <p>
                      Qty: {{ item().qty }}
                      @if (item().material) {
                        <span> · {{ item().material }}</span>
                      }
                    </p>
                  </div>
                  <div class="product-price">
                    {{ totalPayable() | currency:'INR':'symbol':'1.0-0' }}
                  </div>
                </article>
              </div>

              <!-- Delivery information -->
              <div class="delivery-information">
                <div class="delivery-item">
                  <div class="icon-wrapper" aria-hidden="true">
                    <lucide-icon [img]="Calendar" [size]="26" />
                  </div>
                  <div class="delivery-content">
                    <span class="detail-label">Expected Delivery</span>
                    <h4>20 – 22 December 2026</h4>
                  </div>
                </div>

                <div class="delivery-item">
                  <div class="icon-wrapper" aria-hidden="true">
                    <lucide-icon [img]="MapPin" [size]="26" />
                  </div>
                  <div class="delivery-content">
                    <span class="detail-label">Delivering to</span>
                    <h4>{{ selectedAddress()?.city }}, {{ selectedAddress()?.state }} – {{ selectedAddress()?.pin }}</h4>
                  </div>
                </div>
              </div>

              <!-- Order tracking guidance -->
              <div class="order-guidance">
                <p>
                  You can check your order details under
                  <a routerLink="/orders">My Orders</a>
                  in your
                  <a routerLink="/orders">Account</a>.
                </p>
              </div>

              <!-- Primary and secondary actions -->
              <div class="confirmation-actions">
                <button type="button" class="action-button primary-button" routerLink="/orders">
                  <lucide-icon [img]="Truck" [size]="20" aria-hidden="true" />
                  <span>View My Order</span>
                </button>
                <a routerLink="/" class="action-button secondary-button" style="text-decoration: none;">
                  <lucide-icon [img]="ShoppingBag" [size]="20" aria-hidden="true" />
                  <span>Continue Shopping</span>
                </a>
              </div>
            </section>
          </div>
        </div>
      }

      <!-- Corner Cart Illustration across Address, Order Summary & Payment -->
      @if (stage() !== 'success') {
        <img
          [src]="cartImgSrc()"
          alt=""
          aria-hidden="true"
          class="co-corner-cart"
        />
      }
      @if (addressModalOpen()) {
        <div class="co-modal-backdrop" (click)="closeAddressModal()">
          <div
            class="co-modal"
            role="dialog"
            aria-modal="true"
            [attr.aria-labelledby]="'address-modal-title'"
            (click)="$event.stopPropagation()"
          >
            <div class="co-modal-header">
              <h2 id="address-modal-title">{{ editingAddressId() ? 'Edit Delivery Address' : 'Add New Delivery Address' }}</h2>
              <button type="button" class="co-modal-close" (click)="closeAddressModal()" aria-label="Close modal">
                <lucide-icon [img]="X" [size]="20" />
              </button>
            </div>

            <div class="co-modal-body">
              <div class="co-form-grid">
                <div class="co-field">
                  <label>Full Name *</label>
                  <input type="text" [value]="formAddr.name" (input)="formAddr.name = $any($event.target).value" placeholder="Recipient full name" />
                </div>
                <div class="co-field">
                  <label>Mobile Number *</label>
                  <input type="tel" [value]="formAddr.phone" (input)="formAddr.phone = $any($event.target).value" placeholder="10-digit mobile number" maxlength="10" />
                </div>
                <div class="co-field">
                  <label>PIN Code *</label>
                  <input type="text" [value]="formAddr.pin" (input)="formAddr.pin = $any($event.target).value" placeholder="6-digit PIN code" maxlength="6" />
                </div>
                <div class="co-field">
                  <label>Address Type</label>
                  <select [value]="formAddr.tag" (change)="formAddr.tag = $any($event.target).value">
                    <option value="HOME">Home</option>
                    <option value="WORK">Work</option>
                    <option value="OTHER">Other</option>
                  </select>
                </div>
                <div class="co-field co-field-full">
                  <label>House / Flat / Building Details *</label>
                  <input type="text" [value]="formAddr.line" (input)="formAddr.line = $any($event.target).value" placeholder="House no, building, apartment" />
                </div>
                <div class="co-field co-field-full">
                  <label>Street, Area or Locality</label>
                  <input type="text" [value]="formAddr.street || ''" (input)="formAddr.street = $any($event.target).value" placeholder="Street, colony, sector" />
                </div>
                <div class="co-field">
                  <label>Village / Town / City *</label>
                  <input type="text" [value]="formAddr.city" (input)="formAddr.city = $any($event.target).value" placeholder="City or town" />
                </div>
                <div class="co-field">
                  <label>State *</label>
                  <input type="text" [value]="formAddr.state" (input)="formAddr.state = $any($event.target).value" placeholder="State" />
                </div>
              </div>
              @if (addressFormError()) {
                <p class="co-form-error">{{ addressFormError() }}</p>
              }
            </div>

            <div class="co-modal-footer">
              <button type="button" class="co-btn-outline" (click)="closeAddressModal()">Cancel</button>
              <button type="button" class="checkout-primary-button co-modal-save" (click)="saveAddress()">Save Address</button>
            </div>
          </div>
        </div>
      }

      <!-- Delete Confirmation Modal -->
      @if (confirmDeleteId()) {
        <div class="co-modal-backdrop" (click)="confirmDeleteId.set(null)">
          <div class="co-modal co-modal-sm" role="dialog" aria-modal="true" (click)="$event.stopPropagation()">
            <div class="co-modal-header">
              <h2>Delete Address?</h2>
              <button type="button" class="co-modal-close" (click)="confirmDeleteId.set(null)" aria-label="Close">
                <lucide-icon [img]="X" [size]="20" />
              </button>
            </div>
            <div class="co-modal-body">
              <p style="margin: 0; color: #59443C; font-size: 15px;">
                Are you sure you want to remove this delivery address?
              </p>
            </div>
            <div class="co-modal-footer">
              <button type="button" class="co-btn-outline" (click)="confirmDeleteId.set(null)">Cancel</button>
              <button type="button" class="co-btn-danger" (click)="confirmDeleteAddress()">Delete</button>
            </div>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .checkout-page {
      position: relative;
      isolation: isolate;
      background:
        radial-gradient(
          ellipse at 35% 0%,
          rgba(255, 255, 255, 0.85) 0%,
          transparent 65%
        ),
        linear-gradient(
          135deg,
          #FFFCF8 0%,
          #FDF5EC 35%,
          #FBEBDD 70%,
          #F7E0CE 100%
        );
      background-repeat: no-repeat;
      background-size: cover;
      overflow-x: hidden;
      color: #241815;
    }
    .checkout-content {
      position: relative;
      width: min(100% - 48px, 1120px);
      margin-inline: auto;
      padding-block: 16px 48px;
    }

    /* 3-Step Progress Indicator */
    .co-stepper {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 14px;
      margin-bottom: 22px;
    }
    .co-step {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      background: transparent;
      border: 0;
      padding: 0;
      cursor: pointer;
      font: inherit;
    }
    .co-step:disabled { cursor: default; }
    .co-step-dot {
      width: 42px;
      height: 42px;
      border-radius: 50%;
      display: grid;
      place-items: center;
      font-size: 15px;
      font-weight: 700;
      background: #FFFCF7;
      color: #59443C;
      border: 1px solid #DDCDBD;
      transition: all 200ms cubic-bezier(0.22, 1, 0.36, 1);
    }
    .co-step-label {
      font-size: 15px;
      font-weight: 500;
      color: #59443C;
    }
    .co-step.is-active .co-step-dot {
      background: #850E19;
      color: #FFFFFF;
      border-color: #850E19;
    }
    .co-step.is-active .co-step-label {
      color: #581519;
      font-weight: 600;
    }
    .co-step.is-done .co-step-dot {
      background: #581519;
      color: #FFFFFF;
      border-color: #581519;
    }
    .co-step-line {
      width: 90px;
      height: 1.5px;
      background: #DDCDBD;
    }
    .co-step-line.is-done { background: #850E19; }

    /* Two-Column Desktop Layout */
    .checkout-layout {
      display: grid;
      grid-template-columns: minmax(0, 1.45fr) minmax(320px, 1fr);
      gap: 28px;
      align-items: start;
    }
    .checkout-address-column,
    .checkout-summary-column {
      min-width: 0;
    }
    .checkout-summary-column {
      position: sticky;
      top: 96px;
    }

    /* Heading Row */
    .co-heading-row {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 16px;
      margin-bottom: 14px;
      flex-wrap: wrap;
    }
    .co-top-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      margin-bottom: 8px;
    }
    .co-back-link {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      margin-bottom: 0;
      padding: 0;
      border: 0;
      background: transparent;
      color: #581519;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
    }
    .co-back-link:hover { text-decoration: underline; }
    .co-main-heading {
      margin: 0;
      font-size: clamp(22px, 1.8vw, 26px);
      font-weight: 700;
      color: #581519;
      line-height: 1.25;
    }
    .co-main-subtitle {
      margin: 4px 0 0;
      font-size: 14px;
      color: #59443C;
    }
    .co-secure-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 14px;
      border-radius: 999px;
      background: rgba(133, 14, 25, 0.08);
      border: 1px solid rgba(133, 14, 25, 0.18);
      font-size: 13px;
      font-weight: 600;
      color: #581519;
    }

    /* Saved Addresses */
    .co-address-list {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
    .co-address-row {
      display: grid;
      grid-template-columns: 24px 1fr auto;
      gap: 14px;
      align-items: flex-start;
      padding: 16px 20px;
      min-height: 92px;
      border-radius: 14px;
      border: 1px solid #DDCDBD;
      background: #FFFCF7;
      box-shadow: 0 4px 16px rgba(88, 21, 25, 0.05);
      cursor: pointer;
      transition: background 200ms ease, border-color 200ms ease, box-shadow 200ms ease;
    }
    .co-address-row.is-selected {
      background: #FBE9E3;
      border: 1.5px solid #850E19;
    }
    .co-radio-wrap {
      position: relative;
      display: inline-flex;
      margin-top: 3px;
      cursor: pointer;
    }
    .co-radio-wrap input {
      position: absolute;
      opacity: 0;
      width: 20px;
      height: 20px;
      margin: 0;
      cursor: pointer;
    }
    .co-radio-custom {
      width: 20px;
      height: 20px;
      border-radius: 50%;
      border: 2px solid #DDCDBD;
      background: #FFFFFF;
      display: grid;
      place-items: center;
      transition: border-color 180ms ease;
    }
    .co-radio-wrap input:checked + .co-radio-custom {
      border-color: #850E19;
    }
    .co-radio-wrap input:checked + .co-radio-custom::after {
      content: '';
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: #850E19;
    }
    .co-address-name-row {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 6px;
      flex-wrap: wrap;
    }
    .co-address-name {
      font-size: 15px;
      font-weight: 600;
      color: #241815;
    }
    .co-tag {
      font-size: 11px;
      font-weight: 700;
      padding: 3px 9px;
      border-radius: 6px;
      background: rgba(255, 255, 255, 0.85);
      border: 1px solid #DDCDBD;
      color: #581519;
      letter-spacing: 0.4px;
    }
    .co-address-text {
      margin: 0 0 4px;
      font-size: 14px;
      line-height: 1.45;
      color: #3A2822;
    }
    .co-address-phone {
      margin: 0;
      font-size: 14px;
      font-weight: 600;
      color: #241815;
    }
    .co-address-actions {
      display: inline-flex;
      align-items: center;
      gap: 10px;
    }
    .co-action-btn {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      min-height: 44px;
      padding: 6px 8px;
      border: 0;
      background: transparent;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
    }
    .co-action-btn.is-edit { color: #581519; }
    .co-action-btn.is-delete { color: #A32929; }
    .co-action-sep {
      width: 1px;
      height: 16px;
      background: #DDCDBD;
    }

    /* Add New Address Button */
    .co-add-address-btn {
      width: auto;
      min-width: 220px;
      min-height: 46px;
      margin-top: 14px;
      padding: 10px 20px;
      border-radius: 12px;
      border: 1px dashed #850E19;
      background: rgba(255, 252, 247, 0.72);
      color: #581519;
      font-size: 15px;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 10px;
      cursor: pointer;
      transition: background 180ms ease;
    }
    .co-add-address-btn:hover { background: #FBE9E3; }

    /* Estimated Delivery */
    .co-delivery-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      min-height: 56px;
      margin-top: 14px;
      margin-bottom: 16px;
      padding: 10px 14px;
      border-radius: 10px;
      border: 0;
      background: rgba(255, 252, 247, 0.72);
    }
    .co-delivery-left {
      display: flex;
      align-items: center;
      gap: 14px;
    }
    .co-delivery-icon {
      width: 42px;
      height: 42px;
      border-radius: 10px;
      background: #FBE9E3;
      color: #581519;
      display: grid;
      place-items: center;
    }
    .co-delivery-label {
      display: block;
      font-size: 13px;
      color: #59443C;
    }
    .co-delivery-date {
      font-size: 16px;
      font-weight: 700;
      color: #241815;
    }
    .co-free-badge {
      padding: 5px 12px;
      border-radius: 8px;
      background: #EAF3E3;
      color: #1E4620;
      font-size: 13px;
      font-weight: 700;
    }

    /* Primary Glossy Burgundy CTA */
    .checkout-primary-button {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      width: auto;
      min-width: 280px;
      max-width: 100%;
      min-height: 48px;
      padding: 11px 28px;
      border: 1px solid rgba(88, 21, 25, 0.18);
      border-radius: 12px;
      background: linear-gradient(180deg, #A51630 0%, #850E19 48%, #680B15 100%);
      color: #FFFFFF;
      font: inherit;
      font-size: 15px;
      font-weight: 600;
      box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.18), 0 4px 10px rgba(88, 21, 25, 0.10);
      cursor: pointer;
      transition: background 200ms ease, box-shadow 200ms ease, transform 200ms ease;
    }
    .checkout-primary-button:hover:not(:disabled) {
      box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.22), 0 6px 16px rgba(88, 21, 25, 0.16);
      transform: translateY(-1px);
    }
    .checkout-primary-button:disabled {
      opacity: 0.55;
      cursor: not-allowed;
    }

    /* Right-Side Unified Order Summary */
    .co-summary-card {
      background: #FFFCF7;
      border: 1px solid rgba(221, 205, 189, 0.75);
      border-radius: 18px;
      padding: 20px 22px;
      box-shadow: 0 8px 24px rgba(88, 21, 25, 0.05);
    }
    .co-summary-header {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 0 14px;
      border: 0;
      border-bottom: 1px solid #EDE0D4;
      background: transparent;
      color: #581519;
      cursor: pointer;
    }
    .co-summary-title {
      font-size: 22px;
      font-weight: 700;
      color: #581519;
    }
    .co-summary-count {
      font-size: 15px;
      font-weight: 500;
      color: #59443C;
    }
    .co-summary-products {
      padding: 16px 0;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
    .co-summary-product-row {
      display: grid;
      grid-template-columns: 76px 1fr auto;
      gap: 14px;
      align-items: start;
    }
    .co-summary-thumb {
      width: 76px;
      height: 84px;
      border-radius: 10px;
      object-fit: cover;
      border: 1px solid #EDE0D4;
    }
    .co-summary-product-name {
      margin: 0 0 4px;
      font-size: 15px;
      font-weight: 600;
      line-height: 1.35;
      color: #241815;
    }
    .co-summary-product-qty {
      margin: 0;
      font-size: 13px;
      color: #59443C;
    }
    .co-summary-product-price {
      text-align: right;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 2px;
    }
    .co-sp-current {
      font-size: 18px;
      font-weight: 700;
      color: #241815;
    }
    .co-sp-mrp {
      font-size: 13px;
      color: #8C7368;
      text-decoration: line-through;
    }
    .co-sp-off {
      font-size: 12px;
      font-weight: 700;
      color: #1E4620;
      background: #EAF3E3;
      padding: 2px 7px;
      border-radius: 6px;
    }
    .co-summary-divider {
      height: 1px;
      background: #EDE0D4;
      margin-bottom: 16px;
    }
    .co-price-heading {
      margin: 0 0 12px;
      font-size: 20px;
      font-weight: 600;
      color: #581519;
    }
    .co-price-details {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .co-price-row {
      display: flex;
      justify-content: space-between;
      font-size: 15px;
      color: #241815;
    }
    .co-green {
      color: #32613B;
      font-weight: 600;
    }
    .co-total-amount-box {
      margin-top: 14px;
      padding: 12px 14px;
      border-radius: 10px;
      background: #FBE9E3;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .co-total-label {
      font-size: 16px;
      font-weight: 700;
      color: #581519;
    }
    .co-total-value {
      font-size: 22px;
      font-weight: 700;
      color: #581519;
    }
    .co-savings-bar {
      margin-top: 12px;
      padding: 12px 14px;
      border-radius: 10px;
      background: #EAF3E3;
      color: #32613B;
      font-size: 14px;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    /* Bottom Assistance Strip */
    .co-assistance-strip {
      max-width: 820px;
      margin: 24px auto 0;
      display: grid;
      grid-template-columns: 1fr auto 1fr auto 1fr;
      align-items: center;
      gap: 24px;
    }
    .co-assist-item {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
    }
    .co-assist-icon { color: #581519; }
    .co-assist-item strong {
      display: block;
      font-size: 15px;
      color: #241815;
    }
    .co-assist-item span {
      font-size: 13px;
      color: #59443C;
    }
    .co-assist-sep {
      width: 1px;
      height: 32px;
      background: #DDCDBD;
    }
    .co-corner-cart {
      position: absolute;
      right: 24px;
      bottom: 6px;
      width: 260px;
      height: auto;
      filter: drop-shadow(0 14px 18px rgba(44, 24, 20, 0.22));
      pointer-events: none;
      z-index: 0;
    }

    /* Modals */
    .co-modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 1000;
      background: rgba(36, 24, 21, 0.48);
      backdrop-filter: blur(4px);
      display: grid;
      place-items: center;
      padding: 20px;
    }
    .co-modal {
      width: min(100%, 700px);
      background: #FFFCF7;
      border-radius: 20px;
      border: 1px solid #DDCDBD;
      box-shadow: 0 24px 60px rgba(44, 6, 8, 0.22);
      overflow: hidden;
    }
    .co-modal-sm { width: min(100%, 440px); }
    .co-modal-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 18px 24px;
      border-bottom: 1px solid #EDE0D4;
    }
    .co-modal-header h2 {
      margin: 0;
      font-size: 20px;
      font-weight: 700;
      color: #581519;
    }
    .co-modal-close {
      border: 0;
      background: transparent;
      color: #59443C;
      cursor: pointer;
      padding: 4px;
    }
    .co-modal-body { padding: 20px 24px; }
    .co-modal-footer {
      display: flex;
      justify-content: flex-end;
      gap: 12px;
      padding: 16px 24px;
      border-top: 1px solid #EDE0D4;
    }
    .co-modal-save { width: auto; min-height: 44px; padding: 10px 22px; font-size: 15px; }
    .co-form-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 14px;
    }
    .co-field {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .co-field-full { grid-column: 1 / -1; }
    .co-field label {
      font-size: 13px;
      font-weight: 600;
      color: #59443C;
    }
    .co-field input, .co-field select {
      height: 44px;
      padding: 0 12px;
      border-radius: 10px;
      border: 1px solid #DDCDBD;
      background: #FFFFFF;
      font-size: 14px;
      color: #241815;
    }
    .co-form-error {
      margin: 12px 0 0;
      font-size: 13px;
      font-weight: 600;
      color: #A32929;
    }
    .co-btn-outline {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      min-height: 44px;
      padding: 10px 18px;
      border-radius: 10px;
      border: 1.5px solid #581519;
      background: #FFFFFF;
      color: #581519;
      font-size: 14px;
      font-weight: 600;
      text-decoration: none;
      cursor: pointer;
    }
    .co-btn-danger {
      min-height: 44px;
      padding: 10px 20px;
      border-radius: 10px;
      border: 0;
      background: #A32929;
      color: #FFFFFF;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
    }

    /* Stage 2 & Stage 3 Shared */
    .co-summary-address-card {
      background: #FFFCF7;
      border: 1px solid #DDCDBD;
      border-radius: 16px;
      padding: 20px 24px;
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 16px;
      margin-bottom: 16px;
    }
    .co-deliver-label {
      display: block;
      font-size: 12px;
      font-weight: 600;
      color: #59443C;
      margin-bottom: 4px;
    }
    .co-link-btn {
      border: 0;
      background: transparent;
      color: #850E19;
      font-weight: 600;
      cursor: pointer;
    }
    .co-review-product-card {
      background: #FFFCF7;
      border: 1px solid #DDCDBD;
      border-radius: 16px;
      padding: 20px 24px;
      display: flex;
      gap: 18px;
    }
    .co-review-thumb {
      width: 112px;
      height: 136px;
      border-radius: 12px;
      object-fit: cover;
      border: 1px solid #EDE0D4;
    }
    .co-seller { font-size: 12px; font-weight: 600; color: #850E19; }
    .co-product-title { margin: 4px 0; font-size: 18px; color: #241815; }
    .co-variant { margin: 0 0 6px; font-size: 13px; color: #59443C; }
    .co-rating {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      font-size: 13px;
      font-weight: 600;
      color: #32613B;
      margin-bottom: 8px;
    }
    .co-price-line { display: flex; align-items: baseline; gap: 10px; margin-bottom: 12px; }
    .co-price { font-size: 22px; color: #581519; }
    .co-mrp { font-size: 14px; color: #8C7368; text-decoration: line-through; }
    .co-off { font-size: 12px; font-weight: 700; color: #32613B; }
    .co-qty-row { display: flex; align-items: center; gap: 16px; }
    .co-qty-box {
      display: inline-flex;
      align-items: center;
      border: 1px solid #DDCDBD;
      border-radius: 8px;
      overflow: hidden;
      background: #FFFFFF;
    }
    .co-qty-box button {
      width: 30px;
      height: 30px;
      border: 0;
      background: #FBE9E3;
      color: #581519;
      font-weight: 700;
      cursor: pointer;
    }
    .co-qty-box span { padding: 0 12px; font-size: 13px; font-weight: 600; }
    .co-free-text { font-size: 13px; font-weight: 600; color: #32613B; }

    /* Coupon Box */
    .co-coupon-box {
      margin-top: 14px;
      padding: 12px 0;
      border-top: 1px solid #EDE0D4;
      border-bottom: 1px solid #EDE0D4;
    }
    .co-coupon-toggle {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border: 0;
      background: transparent;
      padding: 0;
      color: #581519;
      font-size: 15px;
      font-weight: 600;
      cursor: pointer;
    }
    .co-coupon-title {
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }
    .co-coupon-row {
      display: flex;
      gap: 8px;
      margin-top: 10px;
    }
    .co-coupon-row input {
      flex: 1;
      height: 40px;
      padding: 0 12px;
      border-radius: 8px;
      border: 1px solid #DDCDBD;
      background: #FFFFFF;
      font-size: 13px;
      color: #241815;
    }
    .co-coupon-apply {
      height: 40px;
      padding: 0 16px;
      border-radius: 8px;
      border: 1px solid #DDCDBD;
      background: #FBE9E3;
      color: #581519;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
    }
    .co-coupon-msg {
      margin: 6px 0 0;
      font-size: 12px;
      font-weight: 600;
      color: #32613B;
    }
    .co-coupon-msg.is-err { color: #A32929; }

    /* Payment 3-Column */
    .co-payment-shell {
      background: #FFFCF7;
      border: 1px solid #DDCDBD;
      border-radius: 20px;
      padding: 24px;
    }
    .co-payment-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-bottom: 16px;
      border-bottom: 1px solid #EDE0D4;
      margin-bottom: 20px;
    }
    .co-payment-sub {
      margin: 4px 0 0 26px;
      font-size: 14px;
      color: #59443C;
    }
    .upi-section { width: 100%; }
    .upi-heading {
      margin: 0 0 24px;
      color: #241815;
      font-size: 24px;
      font-weight: 600;
      line-height: 32px;
      letter-spacing: -0.3px;
    }
    .upi-apps {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 16px;
      align-items: start;
    }
    .upi-app {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
      padding: 0;
      border: 0;
      background: transparent;
      font: inherit;
      cursor: pointer;
    }
    .upi-logo-circle {
      box-sizing: border-box;
      width: 80px;
      height: 80px;
      border-radius: 50%;
      border: 1px solid #DDCDBD;
      background: #FFFFFF;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background 200ms ease, border-color 200ms ease, box-shadow 200ms ease;
    }
    .upi-logo-circle img {
      width: 48px;
      height: 48px;
      object-fit: contain;
      display: block;
      mix-blend-mode: multiply;
    }
    .upi-app-name {
      color: #241815;
      font-size: 14px;
      font-weight: 500;
      line-height: 20px;
      text-align: center;
    }
    .upi-app.selected .upi-logo-circle {
      border: 2px solid #850E19;
      background: #F9E8E3;
    }
    .upi-app.selected .upi-app-name {
      color: #581519;
      font-weight: 600;
    }
    .upi-app:hover .upi-logo-circle { border-color: #850E19; }
    .upi-app:focus-visible {
      outline: 2px solid #850E19;
      outline-offset: 6px;
      border-radius: 12px;
    }
    .upi-divider {
      display: flex;
      align-items: center;
      gap: 16px;
      margin: 28px 0 24px;
      color: #59443C;
      font-size: 14px;
    }
    .upi-divider::before,
    .upi-divider::after {
      content: "";
      flex: 1;
      height: 1px;
      background: #DDCDBD;
    }
    @media (max-width: 480px) {
      .upi-apps { gap: 8px; }
      .upi-logo-circle { width: 60px; height: 60px; }
      .upi-logo-circle img { width: 36px; height: 36px; }
      .upi-app-name { font-size: 12px; line-height: 16px; }
    }
    .co-upi-verify-row {
      display: flex;
      gap: 8px;
    }
    .co-upi-verify-row input { flex: 1; }
    .co-upi-offer-box {
      margin-top: 14px;
      padding: 12px 14px;
      border-radius: 12px;
      background: linear-gradient(135deg, #FFF7DA 0%, #FFEFC2 100%);
      border: 1px solid #E8CE82;
      box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.85), 0 3px 10px rgba(184, 138, 80, 0.12);
    }
    .co-pay-actions {
      display: grid;
      grid-template-columns: 1fr auto;
      gap: 12px;
      margin-top: 18px;
      align-items: center;
    }
    .co-pay-actions .checkout-primary-button {
      width: 100%;
      min-width: 0;
    }
    .co-btn-cancel {
      min-height: 48px;
      padding: 0 22px;
      border-radius: 12px;
      border: 1.5px solid #DDCDBD;
      background: #FFFFFF;
      color: #59443C;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
    }
    .co-btn-cancel:hover {
      border-color: #850E19;
      color: #581519;
    }
    .co-cancel-banner {
      margin-top: 12px;
      padding: 12px 14px;
      border-radius: 10px;
      background: #FFF5E3;
      border: 1px solid #E8CE82;
      color: #581519;
      font-size: 13px;
      font-weight: 500;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .co-upi-offer-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }
    .co-upi-offer-top strong { display: block; font-size: 13px; color: #581519; }
    .co-upi-offer-top p { margin: 2px 0 0; font-size: 12px; color: #59443C; }
    .co-offer-pill {
      border: 1px solid #DDCDBD;
      background: #FFFFFF;
      color: #581519;
      font-size: 11px;
      font-weight: 600;
      padding: 5px 10px;
      border-radius: 999px;
      cursor: pointer;
    }
    .co-upi-offer-details {
      margin: 8px 0 0;
      font-size: 12px;
      color: #59443C;
      line-height: 1.45;
    }
    .co-success-fullpage {
      position: relative;
      width: 100%;
      padding: 36px 24px 48px;
      background: radial-gradient(circle at 0% 0%, rgba(34, 160, 61, 0.24) 0%, rgba(253, 248, 243, 0.72) 48%, transparent 100%);
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .co-success-inner {
      position: relative;
      z-index: 1;
      max-width: 680px;
      width: 100%;
      text-align: center;
    }
    .confirmation-details {
      width: 100%;
      max-width: 1180px;
      margin: 0 auto;
      padding: 40px 32px 48px;
      box-sizing: border-box;
      background: transparent;
      border: none;
      box-shadow: none;
      text-align: left;
    }
    .ordered-products {
      display: flex;
      flex-direction: column;
      gap: 24px;
    }
    .product-row {
      display: grid;
      grid-template-columns: 112px minmax(0, 1fr) auto;
      align-items: center;
      gap: 24px;
      padding: 0;
      background: transparent;
      border: none;
      box-shadow: none;
      animation: reveal-up 0.6s ease both;
    }
    .product-image {
      width: 112px;
      height: 112px;
      object-fit: cover;
      border-radius: 16px;
      display: block;
    }
    .product-info { min-width: 0; }
    .product-info h3 {
      margin: 0 0 10px;
      color: #581519;
      font-size: 22px;
      font-weight: 650;
      line-height: 1.4;
      overflow-wrap: anywhere;
    }
    .product-info p {
      margin: 0;
      color: #59443C;
      font-size: 16px;
      font-weight: 400;
      line-height: 1.5;
    }
    .product-price {
      font-size: 30px;
      font-weight: 700;
      color: #850E19;
      white-space: nowrap;
      letter-spacing: -0.5px;
      font-variant-numeric: tabular-nums;
    }
    .delivery-information {
      display: grid;
      grid-template-columns: 0.85fr 1.15fr;
      align-items: start;
      gap: 40px;
      margin-top: 44px;
      animation: reveal-up 0.6s 0.12s ease both;
    }
    .delivery-item {
      display: flex;
      align-items: flex-start;
      gap: 16px;
      min-width: 0;
    }
    .icon-wrapper {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 52px;
      height: 52px;
      flex-shrink: 0;
      border-radius: 50%;
      color: #850E19;
      background: linear-gradient(145deg, #FCEFEB 0%, #F5DFD9 100%);
    }
    .delivery-content {
      padding-top: 2px;
      min-width: 0;
    }
    .delivery-content .detail-label {
      display: block;
      color: #59443C;
      font-size: 15px;
      font-weight: 400;
      margin-bottom: 8px;
    }
    .delivery-content h4 {
      margin: 0;
      font-size: 19px;
      line-height: 1.5;
      font-weight: 650;
      color: #850E19;
      overflow-wrap: anywhere;
    }
    .order-guidance {
      margin-top: 40px;
      text-align: center;
      animation: reveal-up 0.6s 0.2s ease both;
    }
    .order-guidance p {
      margin: 0;
      color: #59443C;
      font-size: 16px;
      line-height: 1.7;
    }
    .order-guidance a {
      color: #850E19;
      font-weight: 650;
      text-decoration: none;
    }
    .order-guidance a:hover { text-decoration: underline; }
    .confirmation-actions {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 20px;
      margin-top: 28px;
      animation: reveal-up 0.6s 0.28s ease both;
    }
    .action-button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      min-height: 56px;
      width: 280px;
      padding: 16px 24px;
      box-sizing: border-box;
      border-radius: 12px;
      font-family: inherit;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      transition: background 250ms ease, box-shadow 250ms ease, transform 250ms ease;
    }
    .action-button .material-symbols-outlined { font-size: 24px; }
    .primary-button {
      color: #FFFFFF;
      background: linear-gradient(180deg, #A7102D 0%, #850E19 55%, #690B13 100%);
      border: 1px solid #850E19;
      box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.24), 0 6px 16px rgba(88, 21, 25, 0.12);
    }
    .primary-button:hover {
      background: linear-gradient(180deg, #B31331 0%, #850E19 100%);
      box-shadow: 0 8px 20px rgba(88, 21, 25, 0.18);
      transform: translateY(-2px);
    }
    .secondary-button {
      background: transparent;
      border: 1.5px solid #850E19;
      color: #850E19;
    }
    .secondary-button:hover {
      background: rgba(133, 14, 25, 0.05);
      transform: translateY(-2px);
    }
    @keyframes reveal-up {
      from { opacity: 0; transform: translateY(12px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @media (max-width: 600px) {
      .confirmation-details { padding: 24px 20px 32px; }
      .product-row { grid-template-columns: 80px minmax(0, 1fr); gap: 14px; }
      .product-image { width: 80px; height: 96px; border-radius: 12px; grid-row: span 2; }
      .product-price { grid-column: 2; font-size: 22px; }
      .delivery-information { grid-template-columns: 1fr; gap: 24px; margin-top: 32px; }
      .icon-wrapper { width: 44px; height: 44px; }
      .confirmation-actions { flex-direction: column; gap: 12px; }
      .action-button { width: 100%; }
    }
    .co-open-thumb {
      width: 72px;
      height: 86px;
      border-radius: 10px;
      object-fit: cover;
    }
    .co-open-item-info {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .co-open-item-name {
      font-size: 17px;
      font-weight: 700;
      color: #581519;
    }
    .co-open-item-meta {
      font-size: 14px;
      color: #59443C;
    }
    .co-open-item-price {
      font-size: 22px;
      font-weight: 800;
      color: #581519;
    }
    .co-open-logistics-split {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 28px;
      margin: 22px 0 18px;
      text-align: left;
      flex-wrap: wrap;
    }
    .co-open-log-item {
      display: flex;
      align-items: center;
      gap: 12px;
      color: #581519;
    }
    .co-open-log-item span {
      display: block;
      font-size: 13px;
      color: #59443C;
    }
    .co-open-log-item strong {
      font-size: 16px;
      font-weight: 700;
      color: #581519;
    }
    .co-log-circle {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      background: #FBE9E3;
      color: #581519;
      display: grid;
      place-items: center;
      flex-shrink: 0;
    }
    .co-open-hint {
      margin: 12px 0 28px;
      font-size: 14px;
      font-weight: 500;
      color: #581519;
      line-height: 1.6;
    }
    .co-confetti-layer {
      position: absolute;
      inset: 0;
      pointer-events: none;
      overflow: hidden;
    }
    .co-paper {
      position: absolute;
      top: -12px;
      width: 10px;
      height: 16px;
      border-radius: 2px;
      opacity: 0;
      animation: coPaperFall 3.2s ease-out forwards;
    }
    .co-paper.p1 { left: 10%; background: #22A03D; animation-delay: 0.1s; }
    .co-paper.p2 { left: 22%; background: #850E19; animation-delay: 0.25s; }
    .co-paper.p3 { left: 35%; background: #D4AA72; animation-delay: 0.15s; }
    .co-paper.p4 { left: 48%; background: #22A03D; animation-delay: 0.35s; }
    .co-paper.p5 { left: 60%; background: #850E19; animation-delay: 0.2s; }
    .co-paper.p6 { left: 72%; background: #D4AA72; animation-delay: 0.4s; }
    .co-paper.p7 { left: 84%; background: #22A03D; animation-delay: 0.12s; }
    .co-paper.p8 { left: 92%; background: #850E19; animation-delay: 0.3s; }
    @keyframes coPaperFall {
      0% { opacity: 0.95; transform: translateY(0) rotate(0deg); }
      100% { opacity: 0; transform: translateY(340px) rotate(320deg); }
    }
    .co-open-title {
      margin: 0 0 6px;
      font-size: clamp(30px, 3vw, 40px);
      font-weight: 800;
      color: #581519;
    }
    .co-open-sub {
      margin: 0 0 16px;
      font-size: 15px;
      font-weight: 600;
      color: #581519;
    }
    .co-open-details {
      margin: 18px 0 24px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .co-open-line {
      margin: 0;
      font-size: 15px;
      font-weight: 600;
      color: #581519;
    }
    .co-open-hint {
      margin: 8px 0 0;
      font-size: 14px;
      font-weight: 500;
      color: #581519;
    }
    .co-open-actions {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 14px;
      flex-wrap: wrap;
    }
    .co-open-actions .checkout-primary-button {
      width: auto;
      min-width: 200px;
    }
    .co-green-tick-wrap {
      display: flex;
      justify-content: center;
      margin: 0 auto 14px;
    }
    .co-green-circle {
      transform-origin: 50px 50px;
      animation: coBadgePop 0.45s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }
    .co-green-check {
      stroke-dasharray: 60;
      stroke-dashoffset: 60;
      animation: coCheckDraw 0.45s cubic-bezier(0.22, 1, 0.36, 1) 0.35s forwards;
    }
    .co-green-ring {
      transform-origin: 50px 50px;
      opacity: 0;
      animation: coRingPulse 0.7s ease-out 0.65s forwards;
    }
    @keyframes coBadgePop {
      0% { opacity: 0; transform: scale(0.4); }
      100% { opacity: 1; transform: scale(1); }
    }
    @keyframes coCheckDraw {
      to { stroke-dashoffset: 0; }
    }
    @keyframes coRingPulse {
      0% { opacity: 0.65; transform: scale(0.95); }
      100% { opacity: 0; transform: scale(1.45); }
    }
    .co-success-green {
      border-color: #B7D7B9;
      background: linear-gradient(180deg, #F4FAF4 0%, #FFFFFF 45%);
    }
    .co-success-tick-anim {
      animation: coTickPop 450ms cubic-bezier(0.22, 1, 0.36, 1) both;
    }
    @keyframes coTickPop {
      0% { transform: scale(0.5); opacity: 0; }
      70% { transform: scale(1.12); opacity: 1; }
      100% { transform: scale(1); opacity: 1; }
    }
    .co-back-btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      border: 0;
      background: transparent;
      font-size: 20px;
      font-weight: 700;
      color: #581519;
      cursor: pointer;
    }
    .co-payment-grid {
      display: grid;
      grid-template-columns: 28% 42% 1fr;
      gap: 20px;
      align-items: start;
    }
    .co-pay-nav { display: flex; flex-direction: column; gap: 10px; }
    .co-pay-nav-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 14px;
      border-radius: 12px;
      border: 1px solid #DDCDBD;
      background: #FFFFFF;
      text-align: left;
      cursor: pointer;
      color: #241815;
    }
    .co-pay-nav-item strong { display: block; font-size: 14px; }
    .co-pay-nav-item span { font-size: 12px; color: #59443C; }
    .co-pay-nav-item.is-active {
      background: #FBE9E3;
      border-color: #850E19;
      color: #581519;
    }
    .co-pay-panel {
      background: #FFFFFF;
      border: 1px solid #DDCDBD;
      border-radius: 14px;
      padding: 20px;
    }
    .co-pay-panel h3 { margin: 0 0 4px; font-size: 18px; color: #581519; }
    .co-pay-sub { margin: 0 0 16px; font-size: 13px; color: #59443C; }
    .co-upi-apps { display: flex; gap: 10px; margin-bottom: 16px; flex-wrap: wrap; }
    .co-upi-chip {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 8px 14px;
      border-radius: 10px;
      border: 1px solid #DDCDBD;
      background: #FFFFFF;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
    }
    .co-upi-chip.is-picked { background: #FBE9E3; border-color: #850E19; }
    .co-upi-badge {
      width: 24px;
      height: 24px;
      border-radius: 6px;
      display: grid;
      place-items: center;
      font-size: 11px;
      font-weight: 700;
      color: #FFFFFF;
    }
    .co-upi-badge.gpay { background: #4285F4; }
    .co-upi-badge.phonepe { background: #5F259F; }
    .co-upi-badge.paytm { background: #00BAF2; }
    .co-bank-list { display: flex; flex-direction: column; gap: 8px; }
    .co-bank-row {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 12px;
      border-radius: 10px;
      border: 1px solid #DDCDBD;
      cursor: pointer;
      font-size: 14px;
    }
    .co-bank-row.is-selected { background: #FBE9E3; border-color: #850E19; }
    .co-cod-box {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 14px;
      border-radius: 10px;
      background: #EAF3E3;
      color: #32613B;
      font-size: 14px;
      font-weight: 600;
    }
    .co-secured-note {
      display: flex;
      align-items: center;
      gap: 6px;
      margin: 14px 0 0;
      font-size: 12px;
      color: #59443C;
    }

    /* Success */
    .co-success-card {
      max-width: 680px;
      margin: 24px auto;
      background: #FFFCF7;
      border: 1px solid #DDCDBD;
      border-radius: 20px;
      padding: 36px 32px;
      text-align: center;
      box-shadow: 0 12px 32px rgba(88, 21, 25, 0.08);
    }
    .co-success-icon {
      width: 64px;
      height: 64px;
      border-radius: 50%;
      background: #EAF3E3;
      color: #32613B;
      display: grid;
      place-items: center;
      margin: 0 auto 14px;
    }
    .co-success-card h1 { margin: 0 0 6px; font-size: 28px; color: #581519; }
    .co-success-sub { margin: 0 0 14px; color: #59443C; }
    .co-order-id {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 8px 14px;
      border-radius: 999px;
      background: #FBE9E3;
      font-size: 14px;
      color: #581519;
      margin-bottom: 22px;
    }
    .co-order-id button { border: 0; background: transparent; color: #581519; cursor: pointer; }
    .co-success-product {
      display: flex;
      align-items: center;
      gap: 14px;
      text-align: left;
      padding: 14px;
      border: 1px solid #DDCDBD;
      border-radius: 12px;
      background: #FFFFFF;
      margin-bottom: 18px;
    }
    .co-success-product img { width: 64px; height: 76px; border-radius: 8px; object-fit: cover; }
    .co-success-product div { display: flex; flex-direction: column; gap: 3px; }
    .co-success-meta {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
      text-align: left;
      margin-bottom: 22px;
    }
    .co-success-meta > div {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      padding: 12px;
      border: 1px solid #DDCDBD;
      border-radius: 10px;
      background: #FFFFFF;
    }
    .co-success-meta span { display: block; font-size: 12px; color: #59443C; }
    .co-success-meta strong { font-size: 13px; color: #241815; }
    .co-success-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }

    @media (max-width: 1023px) {
      .checkout-content { width: min(100% - 40px, 1600px); }
      .checkout-layout { grid-template-columns: 1fr; }
      .checkout-summary-column { position: static; }
      .co-payment-grid { grid-template-columns: 1fr; }
    }
    @media (max-width: 640px) {
      .checkout-content { width: min(100% - 24px, 1600px); padding-block: 16px 80px; }
      .co-address-row { grid-template-columns: 24px 1fr; padding: 16px; }
      .co-address-actions { grid-column: 1 / -1; justify-content: flex-end; }
      .co-form-grid, .co-success-meta, .co-success-actions { grid-template-columns: 1fr; }
      .co-step-line { width: 32px; }
      .co-assist-sep { display: none; }
    }
  `],
})
export class CheckoutPageComponent {
  readonly checkout = inject(CheckoutService)
  private readonly router = inject(Router)

  readonly stage = signal<CheckoutStage>('address')
  readonly summaryExpanded = signal(true)
  readonly addressModalOpen = signal(false)
  readonly editingAddressId = signal<string | null>(null)
  readonly confirmDeleteId = signal<string | null>(null)
  readonly addressFormError = signal('')

  readonly paymentMethod = signal<PaymentMethod>('upi')
  readonly upiApp = signal<'gpay' | 'phonepe' | 'paytm' | 'bhim'>('gpay')
  readonly upiVerified = signal(false)
  readonly upiVerifyMsg = signal('')
  readonly upiOfferOpen = signal(false)
  readonly selectedBank = signal('State Bank of India')
  readonly paying = signal(false)
  readonly orderId = signal('')
  readonly paymentCancelledMsg = signal('')
  readonly couponOpen = signal(true)
  readonly appliedCoupon = signal('')
  readonly couponDiscount = signal(0)
  readonly couponMsg = signal('')
  readonly couponError = signal(false)
  couponInput = ''
  readonly cartImgSrc = signal('/assets/images/odop-checkout-cart.png')

  constructor() {
    this.stripBlackBackground('/assets/images/odop-checkout-cart.png')
  }

  private stripBlackBackground(url: string): void {
    if (typeof window === 'undefined') return
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = img.width
      canvas.height = img.height
      const ctx = canvas.getContext('2d')
      if (!ctx) return
      ctx.drawImage(img, 0, 0)
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
      const data = imageData.data
      for (let i = 0; i < data.length; i += 4) {
        if (data[i] < 28 && data[i + 1] < 28 && data[i + 2] < 28) {
          data[i + 3] = 0
        }
      }
      ctx.putImageData(imageData, 0, 0)
      this.cartImgSrc.set(canvas.toDataURL('image/png'))
    }
    img.src = url
  }

  upiId = ''
  cardNumber = ''
  cardExpiry = ''
  cardCvv = ''

  formAddr: Omit<CheckoutAddress, 'id'> = {
    name: '',
    tag: 'HOME',
    line: '',
    street: '',
    city: '',
    state: 'Odisha',
    pin: '',
    phone: '',
  }

  readonly Math = Math
  readonly Check = Check
  readonly Lock = Lock
  readonly Pencil = Pencil
  readonly Trash2 = Trash2
  readonly Plus = Plus
  readonly Calendar = Calendar
  readonly ArrowRight = ArrowRight
  readonly ArrowLeft = ArrowLeft
  readonly ChevronDown = ChevronDown
  readonly ChevronUp = ChevronUp
  readonly Tag = Tag
  readonly ShieldCheck = ShieldCheck
  readonly Package = Package
  readonly Headphones = Headphones
  readonly Truck = Truck
  readonly Star = Star
  readonly Smartphone = Smartphone
  readonly CreditCard = CreditCard
  readonly Landmark = Landmark
  readonly Wallet = Wallet
  readonly Building2 = Building2
  readonly CheckCircle2 = CheckCircle2
  readonly Copy = Copy
  readonly MapPin = MapPin
  readonly ShoppingBag = ShoppingBag
  readonly X = X

  readonly item = this.checkout.item

  readonly selectedAddress = computed(() =>
    this.checkout.addresses().find(a => a.id === this.checkout.selectedAddressId()) ?? this.checkout.addresses()[0]
  )

  readonly totalMrp = computed(() => this.item().originalPrice * this.item().qty)
  readonly totalPayable = computed(() => Math.max(0, this.item().price * this.item().qty - this.couponDiscount()))
  readonly totalDiscount = computed(() => Math.max(0, this.totalMrp() - this.totalPayable()))
  readonly discountPct = computed(() => {
    const orig = this.item().originalPrice
    const price = this.item().price
    if (!orig || orig <= price) return 0
    return Math.round(((orig - price) / orig) * 100)
  })

  openAddAddressModal(): void {
    this.editingAddressId.set(null)
    this.addressFormError.set('')
    this.formAddr = {
      name: '',
      tag: 'HOME',
      line: '',
      street: '',
      city: '',
      state: 'Odisha',
      pin: '',
      phone: '',
    }
    this.addressModalOpen.set(true)
  }

  openEditAddressModal(addr: CheckoutAddress): void {
    this.editingAddressId.set(addr.id)
    this.addressFormError.set('')
    this.formAddr = {
      name: addr.name,
      tag: addr.tag,
      line: addr.line,
      street: addr.street || '',
      city: addr.city,
      state: addr.state,
      pin: addr.pin,
      phone: addr.phone,
    }
    this.addressModalOpen.set(true)
  }

  closeAddressModal(): void {
    this.addressModalOpen.set(false)
  }

  saveAddress(): void {
    if (!this.formAddr.name.trim() || !this.formAddr.line.trim() || !this.formAddr.city.trim()) {
      this.addressFormError.set('Please fill in all required address fields.')
      return
    }
    if (!/^\d{6}$/.test(this.formAddr.pin.trim())) {
      this.addressFormError.set('Please enter a valid 6-digit PIN code.')
      return
    }
    if (!/^\d{10}$/.test(this.formAddr.phone.trim())) {
      this.addressFormError.set('Please enter a valid 10-digit mobile number.')
      return
    }
    const editId = this.editingAddressId()
    if (editId) {
      this.checkout.updateAddress(editId, { ...this.formAddr })
    } else {
      this.checkout.addAddress({ ...this.formAddr })
    }
    this.addressModalOpen.set(false)
  }

  confirmDeleteAddress(): void {
    const id = this.confirmDeleteId()
    if (id) {
      this.checkout.deleteAddress(id)
    }
    this.confirmDeleteId.set(null)
  }

  goBackToProduct(): void {
    const slug = this.item().slug
    if (slug) {
      this.router.navigate(['/product', slug])
    } else {
      this.router.navigate(['/women/sarees'])
    }
  }

  updateQty(delta: number): void {
    const curr = this.item()
    const nextQty = Math.max(1, curr.qty + delta)
    this.checkout.startCheckout({ ...curr, qty: nextQty })
  }

  applyCoupon(): void {
    const code = this.couponInput.trim().toUpperCase()
    if (!code) {
      this.couponError.set(true)
      this.couponMsg.set('Please enter a coupon code.')
      return
    }
    if (code === 'ODOP10' || code === 'ODOP100' || code === 'HERITAGE') {
      const discount = code === 'ODOP10' ? Math.round(this.item().price * 0.1) : 100
      this.appliedCoupon.set(code)
      this.couponDiscount.set(discount)
      this.couponError.set(false)
      this.couponMsg.set(`Coupon ${code} applied! You saved ₹${discount}.`)
    } else {
      this.couponError.set(true)
      this.couponMsg.set('Invalid coupon code. Try ODOP10 or ODOP100.')
    }
  }

  verifyUpiId(): void {
    const val = this.upiId.trim()
    if (!val || !val.includes('@')) {
      this.upiVerified.set(false)
      this.upiVerifyMsg.set('Please enter a valid UPI ID (e.g. name@bank).')
      return
    }
    this.upiVerified.set(true)
    this.upiVerifyMsg.set(`UPI ID ${val} verified.`)
  }

  cancelPayment(): void {
    this.paymentCancelledMsg.set(
      'Payment cancelled. Your product is saved in your Cart so you can order it anytime.'
    )
  }

  placeOrder(): void {
    this.paying.set(true)
    window.setTimeout(() => {
      const placed = this.checkout.placeOrder(this.paymentMethod())
      this.paying.set(false)
      this.orderId.set(placed.orderId)
      this.stage.set('success')
    }, 600)
  }

  copyOrderId(): void {
    navigator.clipboard?.writeText(this.orderId())
  }
}

import { LucideAngularModule as LucideAngularModuleProxy } from 'lucide-angular'
