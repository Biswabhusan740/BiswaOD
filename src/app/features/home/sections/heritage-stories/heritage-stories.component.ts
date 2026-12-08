import { ChangeDetectionStrategy, Component, ViewChild } from '@angular/core'
import { ArrowRight, LucideAngularModule } from 'lucide-angular'
import { HERITAGE_STORIES } from '../../../../core/data/home.data'
import type { Article } from '../../../../core/models/home.model'
import { InfoDialogComponent } from '../../../../shared/components/info-dialog/info-dialog.component'
import { SectionHeadingComponent } from '../../../../shared/components/section-heading/section-heading.component'
import { ParallaxDirective } from '../../../../shared/directives/parallax.directive'

@Component({
  selector: 'odop-heritage-stories',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SectionHeadingComponent, InfoDialogComponent, LucideAngularModule, ParallaxDirective],
  template: `
    <section class="odop-section odop-linen-band" id="stories-of-odisha" aria-labelledby="stories-heading">
      <div class="odop-container">
        <odop-section-heading
          headingId="stories-heading"
          title="Stories Worth"
          accent="Preserving."
          description="Explore the techniques, natural materials and living traditions behind Odisha’s crafts."
        />

        <div class="odop-stories-grid">
          @for (article of stories; track article.id) {
            <article class="odop-story-card" [class.is-featured]="article.featured">
              <div class="odop-story-media">
                <img
                  [odopParallax]="$index % 2 === 0 ? 4 : -4"
                  [src]="article.image.src"
                  [alt]="article.image.alt"
                  [width]="article.image.width"
                  [height]="article.image.height"
                  loading="lazy"
                />
              </div>
              <div class="odop-story-body">
                <p class="odop-story-meta">{{ article.category }} · {{ article.readingTime }}</p>
                <h3>{{ article.title }}</h3>
                <p class="odop-story-desc">{{ article.description }}</p>
                <button
                  type="button"
                  class="odop-text-cta"
                  (click)="openArticle(article, $event)"
                >
                  <span>Read Story</span>
                  <lucide-icon [img]="ArrowRight" [size]="15" [strokeWidth]="1.75" aria-hidden="true" />
                </button>
              </div>
            </article>
          }
        </div>
      </div>
    </section>

    <odop-info-dialog #storyReader headingId="article-dialog-title" />
  `,
})
export class HeritageStoriesComponent {
  readonly stories = HERITAGE_STORIES
  readonly ArrowRight = ArrowRight
  @ViewChild('storyReader') private reader?: InfoDialogComponent

  openArticle(article: Article, event: Event) {
    this.reader?.open({ title: article.title, body: article.story }, event)
  }
}
