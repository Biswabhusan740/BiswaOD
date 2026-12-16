import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { SellerPortalService } from '../services/seller-portal.service';

@Component({
  selector: 'odop-seller-profile',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="spr-page">
      <header class="spr-head">
        <h1>My Profile &amp; Studio Details</h1>
        <p>Manage your ODOP seller identity, contact information, and payout bank details.</p>
      </header>

      <form class="spr-card" (submit)="save($event)">
        <div class="spr-grid">
          <label class="spr-field">
            <span>Seller Name</span>
            <input type="text" [value]="name()" (input)="name.set(val($event))" />
          </label>
          <label class="spr-field">
            <span>Studio / Business Name</span>
            <input type="text" [value]="businessName()" (input)="businessName.set(val($event))" />
          </label>
          <label class="spr-field">
            <span>Phone Number</span>
            <input type="text" [value]="phone()" (input)="phone.set(val($event))" />
          </label>
          <label class="spr-field">
            <span>Email Address</span>
            <input type="email" [value]="email()" (input)="email.set(val($event))" />
          </label>
          <label class="spr-field">
            <span>UPI ID</span>
            <input type="text" [value]="upiId()" (input)="upiId.set(val($event))" />
          </label>
          <label class="spr-field">
            <span>GSTIN</span>
            <input type="text" [value]="gstNumber()" (input)="gstNumber.set(val($event))" />
          </label>
        </div>

        <div class="spr-foot">
          @if (saved()) {
            <span class="spr-saved">Profile updated successfully.</span>
          }
          <button type="submit" class="spr-btn">Save Changes</button>
        </div>
      </form>
    </div>
  `,
  styles: [`
    .spr-page { max-width: 820px; display: flex; flex-direction: column; gap: 18px; }
    .spr-head h1 { margin: 0 0 4px; font-family: var(--font-serif, Georgia, serif); font-size: 26px; color: #581519; }
    .spr-head p { margin: 0; font-size: 14px; color: #6B4F45; }
    .spr-card { background: #FFFCF7; border: 1px solid #DDD0BC; border-radius: 14px; padding: 22px; display: flex; flex-direction: column; gap: 18px; }
    .spr-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
    .spr-field { display: flex; flex-direction: column; gap: 6px; font-size: 13px; font-weight: 600; }
    .spr-field input { border: 1px solid #DDD0BC; border-radius: 10px; background: #F8F2E8; padding: 10px 12px; font-size: 14px; }
    .spr-foot { display: flex; align-items: center; justify-content: flex-end; gap: 14px; }
    .spr-saved { font-size: 13px; font-weight: 600; color: #23633A; }
    .spr-btn { height: 42px; padding: 0 20px; border-radius: 10px; border: 0; background: #581519; color: #FFFCF7; font-weight: 600; cursor: pointer; }
    @media (max-width: 640px) { .spr-grid { grid-template-columns: 1fr; } }
  `],
})
export class SellerProfileComponent {
  private readonly portal = inject(SellerPortalService);
  private readonly p = this.portal.profile();

  readonly name = signal(this.p.name);
  readonly businessName = signal(this.p.businessName);
  readonly phone = signal(this.p.phone);
  readonly email = signal(this.p.email);
  readonly upiId = signal(this.p.upiId);
  readonly gstNumber = signal(this.p.gstNumber);
  readonly saved = signal(false);

  val(e: Event): string {
    return (e.target as HTMLInputElement).value;
  }

  save(e: Event): void {
    e.preventDefault();
    this.portal.updateProfile({
      name: this.name(),
      businessName: this.businessName(),
      phone: this.phone(),
      email: this.email(),
      upiId: this.upiId(),
      gstNumber: this.gstNumber(),
    });
    this.saved.set(true);
  }
}
