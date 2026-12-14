import { ChangeDetectionStrategy, Component, inject } from '@angular/core'
import { RouterLink, RouterOutlet } from '@angular/router'
import { ArrowLeft, HelpCircle, LucideAngularModule } from 'lucide-angular'
import { SellerAuthService } from './seller-auth.service'

@Component({
  selector: 'odop-seller-auth-layout',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, RouterLink, LucideAngularModule],
  template: `
    <div class="sa-shell">
      <main class="sa-split">
        <!-- Left 42%: Heritage Storytelling Panel -->
        <aside class="sa-story-panel" aria-label="ODOP Odisha Artisan Story">
          <div class="sa-story-content">
            <p class="sa-story-eyebrow">ODOP ODISHA · SELLER EXPERIENCE</p>
            <h1 class="sa-story-title">
              From Your Hands<br />
              <em>to the World.</em>
            </h1>
            <p class="sa-story-copy">
              Every craft carries a story, every artisan holds a dream. Let ODOP help yours reach further.
            </p>

            <div class="sa-arch-frame">
              <div class="sa-arch-inner">
                <img
                  src="/images/artisan-stage-weaving.jpg"
                  alt="Odisha handloom artisan weaving traditional Sambalpuri textile"
                  loading="eager"
                />
              </div>
              <div class="sa-arch-badge">
                <span>30 Districts</span>
                <span>•</span>
                <span>Authentic Crafts</span>
              </div>
            </div>
          </div>
          <div class="sa-story-border" aria-hidden="true"></div>
        </aside>

        <!-- Right 58%: Open Registration / Auth Workspace -->
        <section class="sa-workspace" aria-label="Seller authentication workspace">
          <div class="sa-workspace-inner">
            <router-outlet />
          </div>
          <footer class="sa-legal-footer">
            <span>© ODOP Odisha Digital Commerce Platform</span>
            <span>•</span>
            <a routerLink="/become-a-seller" fragment="documents">Document Checklist</a>
          </footer>
        </section>
      </main>
    </div>
  `,
})
export class SellerAuthLayoutComponent {
  readonly auth = inject(SellerAuthService)
  readonly ArrowLeft = ArrowLeft
  readonly HelpCircle = HelpCircle
}
