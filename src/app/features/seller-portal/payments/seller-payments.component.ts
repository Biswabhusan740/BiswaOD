import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { PaymentTab, SellerPortalService } from '../services/seller-portal.service';

@Component({
  selector: 'odop-seller-payments',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CurrencyPipe],
  template: `
    <div class="spy-page">
      <header class="spy-head">
        <h1>Payments &amp; Finance</h1>
        <p>Track settlements to Bank Account ending in ****{{ portal.profile().bankLast4 }} ({{ portal.profile().upiId }}).</p>
      </header>

      <section class="spy-kpis">
        <article class="spy-card">
          <span>Total Settled Payouts</span>
          <strong>{{ portal.settledPayoutTotal() | currency:'INR':'symbol':'1.0-0' }}</strong>
        </article>
        <article class="spy-card">
          <span>Pending Settlement</span>
          <strong>{{ portal.pendingSettlementAmount() | currency:'INR':'symbol':'1.0-0' }}</strong>
        </article>
        <article class="spy-card">
          <span>GSTIN</span>
          <strong>{{ portal.profile().gstNumber }}</strong>
        </article>
      </section>

      <div class="spy-tabs">
        @for (t of tabs; track t.value) {
          <button type="button" [class.active]="tab() === t.value" (click)="tab.set(t.value)">
            {{ t.label }}
          </button>
        }
      </div>

      <div class="spy-table-wrap">
        <table class="spy-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Reference</th>
              <th>Type</th>
              <th>Status</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            @for (txn of portal.transactions(); track txn.id) {
              <tr>
                <td>{{ txn.date }}</td>
                <td>{{ txn.orderNumber }} @if (txn.utr) { <small>({{ txn.utr }})</small> }</td>
                <td>{{ txn.type }}</td>
                <td><span class="spy-status" [class.settled]="txn.status === 'Settled'">{{ txn.status }}</span></td>
                <td [class.neg]="txn.amount < 0">
                  {{ txn.amount | currency:'INR':'symbol':'1.0-0' }}
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .spy-page { display: flex; flex-direction: column; gap: 18px; }
    .spy-head h1 { margin: 0 0 4px; font-family: var(--font-serif, Georgia, serif); font-size: 26px; color: #581519; }
    .spy-head p { margin: 0; font-size: 14px; color: #6B4F45; }
    .spy-kpis { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
    .spy-card { background: #FFFCF7; border: 1px solid #DDD0BC; border-radius: 14px; padding: 16px 18px; display: flex; flex-direction: column; gap: 6px; }
    .spy-card span { font-size: 12px; color: #6B4F45; font-weight: 600; }
    .spy-card strong { font-size: 20px; color: #1E1210; }
    .spy-tabs { display: flex; gap: 8px; flex-wrap: wrap; }
    .spy-tabs button {
      border: 1px solid #DDD0BC; background: #FFFCF7; color: #6B4F45;
      padding: 7px 14px; border-radius: 999px; font-size: 13px; font-weight: 600; cursor: pointer;
    }
    .spy-tabs button.active { background: #581519; border-color: #581519; color: #FFFCF7; }
    .spy-table-wrap { background: #FFFCF7; border: 1px solid #DDD0BC; border-radius: 14px; overflow-x: auto; }
    .spy-table { width: 100%; border-collapse: collapse; font-size: 14px; }
    .spy-table th { text-align: left; padding: 14px 16px; border-bottom: 1px solid #DDD0BC; font-size: 12px; color: #6B4F45; text-transform: uppercase; }
    .spy-table td { padding: 13px 16px; border-bottom: 1px solid #EEE5D6; }
    .spy-status { padding: 3px 10px; border-radius: 999px; font-size: 12px; font-weight: 700; background: #FFDDA8; color: #8A4F04; }
    .spy-status.settled { background: #E5ECD9; color: #23633A; }
    .neg { color: #B42318; }
    @media (max-width: 768px) { .spy-kpis { grid-template-columns: 1fr; } }
  `],
})
export class SellerPaymentsComponent {
  readonly portal = inject(SellerPortalService);
  readonly tab = signal<PaymentTab>('overview');
  readonly tabs: { label: string; value: PaymentTab }[] = [
    { label: 'Overview', value: 'overview' },
    { label: 'Transactions', value: 'transactions' },
    { label: 'Settlements', value: 'settlements' },
    { label: 'Invoices', value: 'invoices' },
    { label: 'Statements', value: 'statements' },
  ];
}
