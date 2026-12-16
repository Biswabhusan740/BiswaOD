import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SellerPortalService } from '../services/seller-portal.service';

@Component({
  selector: 'odop-seller-notifications',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <div class="sn-page">
      <header class="sn-head">
        <div>
          <h1>Notifications</h1>
          <p>Order updates, stock alerts, settlement credits, and scheme deadlines.</p>
        </div>
        <button type="button" class="sn-mark-all" (click)="portal.markAllNotificationsRead()">
          Mark all as read
        </button>
      </header>

      <div class="sn-list">
        @for (n of portal.notifications(); track n.id) {
          <article class="sn-card" [class.unread]="!n.read">
            <div class="sn-body">
              <div class="sn-top">
                <span class="sn-cat">{{ n.category }}</span>
                <small>{{ n.time }}</small>
              </div>
              <h3>{{ n.title }}</h3>
              <p>{{ n.message }}</p>
            </div>
            <div class="sn-actions">
              @if (n.route) {
                <a [routerLink]="n.route" (click)="portal.markNotificationRead(n.id)" class="sn-link">Open</a>
              }
              @if (!n.read) {
                <button type="button" (click)="portal.markNotificationRead(n.id)">Mark read</button>
              }
            </div>
          </article>
        }
      </div>
    </div>
  `,
  styles: [`
    .sn-page { max-width: 860px; display: flex; flex-direction: column; gap: 18px; }
    .sn-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
    .sn-head h1 { margin: 0 0 4px; font-family: var(--font-serif, Georgia, serif); font-size: 26px; color: #581519; }
    .sn-head p { margin: 0; font-size: 14px; color: #6B4F45; }
    .sn-mark-all { border: 1px solid #DDD0BC; background: #FFFCF7; padding: 8px 14px; border-radius: 9px; font-size: 13px; font-weight: 600; cursor: pointer; }
    .sn-list { display: flex; flex-direction: column; gap: 10px; }
    .sn-card { background: #FFFCF7; border: 1px solid #DDD0BC; border-radius: 12px; padding: 15px 18px; display: flex; justify-content: space-between; gap: 14px; align-items: center; flex-wrap: wrap; }
    .sn-card.unread { border-left: 4px solid #581519; }
    .sn-top { display: flex; align-items: center; gap: 10px; font-size: 12px; color: #6B4F45; }
    .sn-cat { padding: 2px 8px; border-radius: 999px; background: #F4E7D5; color: #581519; font-weight: 700; }
    .sn-body h3 { margin: 4px 0 2px; font-size: 15px; }
    .sn-body p { margin: 0; font-size: 13px; color: #6B4F45; }
    .sn-actions { display: flex; gap: 8px; align-items: center; }
    .sn-link { padding: 6px 12px; border-radius: 8px; background: #581519; color: #FFFCF7; font-size: 12px; font-weight: 600; text-decoration: none; }
    .sn-actions button { border: 1px solid #DDD0BC; background: #F8F2E8; padding: 6px 10px; border-radius: 8px; font-size: 12px; cursor: pointer; }
  `],
})
export class SellerNotificationsComponent {
  readonly portal = inject(SellerPortalService);
}
