import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { SellerPortalService } from '../services/seller-portal.service';

@Component({
  selector: 'odop-seller-support',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="ssu-page">
      <header class="ssu-head">
        <h1>Help &amp; Seller Support</h1>
        <p>Reach your district nodal officer or raise a support ticket. Helpline: +91 674-1234567</p>
      </header>

      <form class="ssu-card" (submit)="submit($event)">
        <h2>Raise a New Ticket</h2>
        <div class="ssu-grid">
          <label class="ssu-field">
            <span>Category</span>
            <select [value]="category()" (change)="category.set(val($event))">
              <option>Catalogue Review</option>
              <option>Orders &amp; Shipping</option>
              <option>Payments &amp; Settlements</option>
              <option>GI Tag &amp; Documents</option>
            </select>
          </label>
          <label class="ssu-field">
            <span>Subject *</span>
            <input type="text" required [value]="subject()" (input)="subject.set(val($event))" placeholder="Briefly describe your question..." />
          </label>
        </div>
        <button type="submit" class="ssu-btn">Submit Ticket</button>
      </form>

      <section class="ssu-tickets">
        <h2>Your Support Tickets</h2>
        @for (t of portal.tickets(); track t.id) {
          <article class="ssu-ticket">
            <div class="ssu-top">
              <strong>{{ t.id }} · {{ t.category }}</strong>
              <span class="ssu-status">{{ t.status }}</span>
            </div>
            <h3>{{ t.subject }}</h3>
            <p>{{ t.lastReply }}</p>
            <small>Created: {{ t.createdAt }}</small>
          </article>
        }
      </section>
    </div>
  `,
  styles: [`
    .ssu-page { max-width: 860px; display: flex; flex-direction: column; gap: 18px; }
    .ssu-head h1 { margin: 0 0 4px; font-family: var(--font-serif, Georgia, serif); font-size: 26px; color: #581519; }
    .ssu-head p { margin: 0; font-size: 14px; color: #6B4F45; }
    .ssu-card { background: #FFFCF7; border: 1px solid #DDD0BC; border-radius: 14px; padding: 20px; display: flex; flex-direction: column; gap: 14px; }
    .ssu-card h2, .ssu-tickets h2 { margin: 0; font-family: var(--font-serif, Georgia, serif); font-size: 18px; color: #581519; }
    .ssu-grid { display: grid; grid-template-columns: 220px 1fr; gap: 14px; }
    .ssu-field { display: flex; flex-direction: column; gap: 6px; font-size: 13px; font-weight: 600; }
    .ssu-field input, .ssu-field select { border: 1px solid #DDD0BC; border-radius: 10px; background: #F8F2E8; padding: 10px 12px; font-size: 14px; }
    .ssu-btn { align-self: flex-start; height: 40px; padding: 0 18px; border-radius: 10px; border: 0; background: #581519; color: #FFFCF7; font-weight: 600; cursor: pointer; }
    .ssu-tickets { display: flex; flex-direction: column; gap: 10px; }
    .ssu-ticket { background: #FFFCF7; border: 1px solid #DDD0BC; border-radius: 12px; padding: 15px 18px; }
    .ssu-top { display: flex; justify-content: space-between; font-size: 12px; color: #6B4F45; }
    .ssu-status { padding: 2px 9px; border-radius: 999px; background: #FFDDA8; color: #8A4F04; font-weight: 700; }
    .ssu-ticket h3 { margin: 5px 0 3px; font-size: 15px; }
    .ssu-ticket p { margin: 0 0 4px; font-size: 13px; color: #4A352D; }
    .ssu-ticket small { font-size: 11px; color: #8A6D60; }
    @media (max-width: 640px) { .ssu-grid { grid-template-columns: 1fr; } }
  `],
})
export class SellerSupportComponent {
  readonly portal = inject(SellerPortalService);
  readonly category = signal('Catalogue Review');
  readonly subject = signal('');

  val(e: Event): string {
    return (e.target as HTMLInputElement).value;
  }

  submit(e: Event): void {
    e.preventDefault();
    const s = this.subject().trim();
    if (!s) return;
    this.portal.createSupportTicket(s, this.category());
    this.subject.set('');
  }
}
