import { ChangeDetectionStrategy, Component, signal } from '@angular/core'
import { RouterLink } from '@angular/router'
import { ArrowRight, LucideAngularModule } from 'lucide-angular'
import { ARTISAN_SPOTLIGHT } from '../../../../core/data/home.data'
import { ParallaxDirective } from '../../../../shared/directives/parallax.directive'

@Component({
  selector: 'odop-artisan-spotlight',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideAngularModule, ParallaxDirective, RouterLink],
  template: `
    <section class="odop-section odop-artisan-section" id="artisans" aria-labelledby="artisan-heading">
      <div class="odop-container odop-artisan-container">
        <div class="odop-artisan-split">
          <div class="odop-artisan-media">
            @for (stage of profile.stages; track stage.number; let index = $index) {
              @if (index === activeStageIndex()) {
                <div class="odop-artisan-featured">
                  <img
                    class="odop-artisan-main-image"
                    [odopParallax]="4"
                    [src]="stage.image.src"
                    [alt]="stage.image.alt"
                    [width]="stage.image.width"
                    [height]="stage.image.height"
                    loading="lazy"
                  />
                </div>
              }
            }
            <div class="odop-artisan-thumbnails" role="group" aria-label="Scenes from the weaving process">
              @for (stage of profile.stages; track stage.number; let index = $index) {
                @if (index !== activeStageIndex()) {
                  <button
                    class="odop-artisan-thumbnail"
                    type="button"
                    [attr.aria-label]="'Show ' + stage.label + ' stage'"
                    (click)="selectStage(index)"
                  >
                    <img [src]="stage.image.src" alt="" [width]="stage.image.width" [height]="stage.image.height" loading="lazy" />
                  </button>
                }
              }
            </div>
          </div>

          <div class="odop-artisan-copy">
            <h2 id="artisan-heading">
              From Their Hands,<br />
              <em>To Your Home.</em>
            </h2>

            <div class="odop-artisan-stage-panel" aria-live="polite" aria-atomic="true">
              @for (stage of profile.stages; track stage.number; let index = $index) {
                @if (index === activeStageIndex()) {
                  <article class="odop-artisan-stage-slide">
                    <span class="odop-artisan-stage-number">{{ stage.number }} <span>/ 04</span></span>
                    <h3>{{ stage.label }}</h3>
                    <p>{{ stage.detail }}</p>
                  </article>
                }
              }
            </div>

            <div class="odop-artisan-actions">
              <a class="odop-artisan-action odop-artisan-action-primary" href="#stories-of-odisha">
                <span>Explore Their Craft</span>
                <lucide-icon [img]="ArrowRight" [size]="17" [strokeWidth]="1.75" aria-hidden="true" />
              </a>
              <a class="odop-artisan-action odop-artisan-action-secondary" routerLink="/become-a-seller">
                <span>Join Our Artisan Community</span>
                <lucide-icon [img]="ArrowRight" [size]="17" [strokeWidth]="1.75" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ArtisanSpotlightComponent {
  readonly profile = ARTISAN_SPOTLIGHT
  readonly activeStageIndex = signal(2)
  readonly ArrowRight = ArrowRight

  selectStage(index: number): void {
    this.activeStageIndex.set(index)
  }
}
