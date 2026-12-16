import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SellerPortalService } from '../services/seller-portal.service';

@Component({
  selector: 'odop-seller-training',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="str-page">
      <header class="str-head">
        <h1>Training &amp; Learning</h1>
        <p>Short, practical lessons on craft photography, safe packaging, and fair pricing.</p>
      </header>

      <div class="str-list">
        @for (m of portal.training(); track m.id) {
          <article class="str-card">
            <div class="str-body">
              <span class="str-meta">{{ m.category }} · {{ m.duration }} · {{ m.level }}</span>
              <h3>{{ m.title }}</h3>
              <p>{{ m.summary }}</p>
            </div>
            <button
              type="button"
              class="str-btn"
              [class.done]="m.completed"
              (click)="portal.toggleTrainingComplete(m.id)"
            >
              {{ m.completed ? '✓ Completed' : 'Mark Complete' }}
            </button>
          </article>
        }
      </div>
    </div>
  `,
  styles: [`
    .str-page { display: flex; flex-direction: column; gap: 18px; }
    .str-head h1 { margin: 0 0 4px; font-family: var(--font-serif, Georgia, serif); font-size: 26px; color: #581519; }
    .str-head p { margin: 0; font-size: 14px; color: #6B4F45; }
    .str-list { display: flex; flex-direction: column; gap: 12px; }
    .str-card { background: #FFFCF7; border: 1px solid #DDD0BC; border-radius: 14px; padding: 18px 20px; display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
    .str-body { flex: 1; min-width: 240px; }
    .str-meta { font-size: 12px; font-weight: 700; color: #792622; text-transform: uppercase; }
    .str-body h3 { margin: 4px 0; font-size: 17px; }
    .str-body p { margin: 0; font-size: 13px; color: #6B4F45; }
    .str-btn { height: 38px; padding: 0 16px; border-radius: 10px; border: 1px solid #581519; background: #581519; color: #FFFCF7; font-size: 13px; font-weight: 600; cursor: pointer; }
    .str-btn.done { background: #E5ECD9; border-color: #C2D4A9; color: #23633A; }
  `],
})
export class SellerTrainingComponent {
  readonly portal = inject(SellerPortalService);
}
