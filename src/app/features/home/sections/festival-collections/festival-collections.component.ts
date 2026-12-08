import { ChangeDetectionStrategy, Component } from '@angular/core'
import { RouterLink } from '@angular/router'
import { FESTIVAL_CAMPAIGNS } from '../../../../core/data/home.data'
import { ParallaxDirective } from '../../../../shared/directives/parallax.directive'
import { SectionHeadingComponent } from '../../../../shared/components/section-heading/section-heading.component'

@Component({
  selector: 'odop-festival-collections',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ParallaxDirective, RouterLink, SectionHeadingComponent],
  template: `
    <section class="odop-section odop-festival-section" id="festival-collections" aria-labelledby="festival-heading">
      <div class="odop-container">
        <header class="odop-festival-header">
          <odop-section-heading
            headingId="festival-heading"
            title="Celebrations of"
            accent="Odisha."
            description="Culturally rooted edits for Raja Parba, Nuakhai, Rath Yatra, Durga Puja and Odisha weddings."
          />
        </header>
        <div class="odop-festival-grid">
          @for (campaign of campaigns; track campaign.id; let i = $index) {
            <article class="odop-festival-card">
              <div class="odop-festival-media">
                <img
                  [odopParallax]="i % 2 === 0 ? 4 : -4"
                  [src]="campaign.image.src"
                  [alt]="campaign.image.alt"
                  [width]="campaign.image.width"
                  [height]="campaign.image.height"
                  [style.object-position]="campaign.imagePosition ?? 'center center'"
                  loading="lazy"
                />
              </div>
              <div
                class="odop-festival-copy"
                [style.--festival-image]="'url(' + campaign.image.src + ')'"
              >
                <p class="odop-festival-tagline">{{ campaign.theme }}</p>
                <h3>{{ campaign.title }}</h3>
                <p class="odop-festival-description">{{ campaign.description }}</p>
                <a
                  class="odop-festival-cta"
                  [routerLink]="campaign.href"
                  [attr.aria-label]="'Explore the ' + campaign.title + ' edit'"
                >
                  <span>Explore the edit</span>
                  <span class="odop-festival-arrow" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none">
                      <path d="M5 12h14m-7-7 7 7-7 7" />
                    </svg>
                  </span>
                </a>
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class FestivalCollectionsComponent {
  readonly campaigns = FESTIVAL_CAMPAIGNS
}
