import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SellerPortalService } from '../services/seller-portal.service';

@Component({
  selector: 'odop-seller-schemes',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="ssc-page">
      <header class="ssc-head">
        <h1>Government Schemes &amp; Subsidies</h1>
        <p>Explore Odisha &amp; Central Government grants, toolkit subsidies, and exhibition stalls.</p>
      </header>

      <div class="ssc-grid">
        @for (s of portal.schemes(); track s.id) {
          <article class="ssc-card">
            <span class="ssc-tag">{{ s.tag }}</span>
            <h3>{{ s.title }}</h3>
            <p class="ssc-dept">{{ s.department }}</p>
            <p class="ssc-benefit">{{ s.benefit }}</p>
            <div class="ssc-meta">
              <span>Eligibility: {{ s.eligibility }}</span>
              <span>Deadline: {{ s.deadline }}</span>
            </div>
            <button
              type="button"
              class="ssc-btn"
              [disabled]="s.applied"
              (click)="portal.applyToScheme(s.id)"
            >
              {{ s.applied ? '✓ Applied' : 'Apply Now' }}
            </button>
          </article>
        }
      </div>
    </div>
  `,
  styles: [`
    .ssc-page { display: flex; flex-direction: column; gap: 18px; }
    .ssc-head h1 { margin: 0 0 4px; font-family: var(--font-serif, Georgia, serif); font-size: 26px; color: #581519; }
    .ssc-head p { margin: 0; font-size: 14px; color: #6B4F45; }
    .ssc-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
    .ssc-card { background: #FFFCF7; border: 1px solid #DDD0BC; border-radius: 14px; padding: 18px; display: flex; flex-direction: column; gap: 8px; }
    .ssc-tag { align-self: flex-start; padding: 3px 10px; border-radius: 999px; background: #F4E7D5; color: #581519; font-size: 11px; font-weight: 700; }
    .ssc-card h3 { margin: 0; font-size: 17px; color: #1E1210; }
    .ssc-dept { margin: 0; font-size: 12px; color: #6B4F45; font-weight: 600; }
    .ssc-benefit { margin: 4px 0; font-size: 14px; color: #1E1210; }
    .ssc-meta { display: flex; flex-direction: column; gap: 2px; font-size: 12px; color: #6B4F45; margin-top: auto; }
    .ssc-btn { margin-top: 10px; height: 40px; border-radius: 10px; border: 0; background: #581519; color: #FFFCF7; font-weight: 600; cursor: pointer; }
    .ssc-btn:disabled { background: #E5ECD9; color: #23633A; cursor: default; }
    @media (max-width: 960px) { .ssc-grid { grid-template-columns: 1fr; } }
  `],
})
export class SellerSchemesComponent {
  readonly portal = inject(SellerPortalService);
}
