import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core'
import { RouterLink } from '@angular/router'
import { ArrowLeft, ArrowRight, ArrowUpRight, LucideAngularModule } from 'lucide-angular'
import { getDistrictTheme, ODISHA_DISTRICTS, type DistrictRecord } from '../../../../core/data/districts.data'

@Component({
  selector: 'odop-district-specialities',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, LucideAngularModule],
  template: `
    <section class="district-specialities" aria-labelledby="district-specialities-heading">
      <img
        class="district-decor district-decor--chakra"
        src="/images/district-specialities/heritage-chakra.png"
        alt=""
        aria-hidden="true"
        loading="lazy"
      />
      <img
        class="district-decor district-decor--motif"
        src="/images/district-specialities/sambalpuri-motif.png"
        alt=""
        aria-hidden="true"
        loading="lazy"
      />
      <img
        class="district-decor district-decor--village"
        src="/images/district-specialities/odisha-village-border.png"
        alt=""
        aria-hidden="true"
        loading="lazy"
      />

      <div class="odop-container district-container">
        <div class="district-header">
          <h2 id="district-specialities-heading">Odisha, <em>Crafted with Love.</em></h2>
        </div>

        <div class="district-controls">
          <div class="district-pills" role="tablist" aria-label="Filter by Odisha craft">
            @for (pill of filterPills; track pill.id) {
              <button
                type="button"
                role="tab"
                class="district-pill"
                [class.is-active]="activeFilter() === pill.id"
                [attr.aria-selected]="activeFilter() === pill.id"
                (click)="selectFilter(pill.id)"
              >
                {{ pill.label }}
              </button>
            }
          </div>
        </div>

        <div class="seller-gallery">
          @for (d of visibleWindow(); track d.id; let i = $index) {
            <article
              class="seller-card"
              [class.is-active]="activeIndex() === i"
              [style.--district-surface]="themeFor(d).surface"
              [style.--district-highlight]="themeFor(d).highlight"
              [style.--district-depth]="themeFor(d).depth"
              [style.--district-text]="themeFor(d).text"
              (pointerenter)="onPointerEnter($event, i)"
            >
              <button
                type="button"
                class="seller-card__media"
                [attr.aria-label]="'Explore ' + d.name"
                [attr.aria-pressed]="activeIndex() === i"
                (click)="activate(i)"
              >
                <img
                  [src]="d.primaryImage"
                  [alt]="d.primaryImageAlt"
                  [style.object-position]="d.imageObjectPosition || 'center center'"
                  referrerpolicy="no-referrer"
                  loading="lazy"
                />
              </button>

              <button
                type="button"
                class="seller-card__preview"
                [hidden]="activeIndex() === i"
                (click)="activate(i)"
              >
                <span class="seller-card__number">{{ formatIndex(windowStart() + i + 1) }}</span>
                <span class="seller-card__name">{{ d.name }}</span>
              </button>

              <div
                class="seller-card__content"
                [attr.inert]="activeIndex() !== i ? '' : null"
                [attr.aria-hidden]="activeIndex() !== i"
              >
                <span class="seller-card__counter">
                  {{ formatIndex(windowStart() + i + 1) }} / {{ formatIndex(filteredDistricts().length) }}
                </span>

                <h2>{{ d.name }}</h2>

                <p class="seller-card__tagline">{{ d.region }}</p>

                <div class="seller-card__craft">
                  <img
                    [src]="d.detailImage"
                    [alt]="d.detailImageAlt"
                    referrerpolicy="no-referrer"
                    loading="lazy"
                  />
                  <div>
                    <span>THE CRAFT</span>
                    <h3>{{ d.primarySpeciality }}</h3>
                    <p>{{ d.region }} Heritage</p>
                  </div>
                </div>

                <a
                  class="seller-card__cta"
                  [routerLink]="d.route"
                  [queryParams]="d.queryParams"
                >
                  <span>Explore Collection</span>
                  <lucide-icon [img]="ArrowUpRight" [size]="16" [strokeWidth]="1.75" aria-hidden="true" />
                </a>
              </div>
            </article>
          }
        </div>

        <div class="district-progress-bar-row">
          <div class="district-progress-track" aria-hidden="true">
            <div
              class="district-progress-fill"
              [style.width.%]="((windowStart() + activeIndex() + 1) / filteredDistricts().length) * 100"
            ></div>
          </div>
          <span class="district-progress-counter">
            {{ formatIndex(windowStart() + activeIndex() + 1) }} / {{ formatIndex(filteredDistricts().length) }}
          </span>
          <div class="district-arrows">
            <button
              type="button"
              class="district-arrow-btn"
              aria-label="Previous districts"
              [disabled]="windowStart() === 0 && activeIndex() === 0"
              (click)="prevSlide()"
            >
              <lucide-icon [img]="ArrowLeft" [size]="16" [strokeWidth]="1.75" aria-hidden="true" />
            </button>
            <button
              type="button"
              class="district-arrow-btn district-arrow-btn--primary"
              aria-label="Next districts"
              [disabled]="windowStart() + activeIndex() >= filteredDistricts().length - 1"
              (click)="nextSlide()"
            >
              <lucide-icon [img]="ArrowRight" [size]="16" [strokeWidth]="1.75" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div class="district-footer-cta">
          <a class="district-all-btn" routerLink="/odisha-specials" [queryParams]="{ view: 'districts' }">
            <span>Explore All 30 Districts</span>
            <lucide-icon [img]="ArrowUpRight" [size]="16" [strokeWidth]="1.75" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  `,
})
export class DistrictSpecialitiesComponent {
  readonly ArrowLeft = ArrowLeft
  readonly ArrowRight = ArrowRight
  readonly ArrowUpRight = ArrowUpRight

  readonly allDistricts: DistrictRecord[] = ODISHA_DISTRICTS
  readonly filterPills = [
    { id: 'all', label: 'All Districts (30)' },
    { id: 'handloom', label: 'Handloom' },
    { id: 'handicraft', label: 'Handicraft' },
    { id: 'metal', label: 'Metal Craft' },
    { id: 'natural', label: 'Natural Fibre' },
    { id: 'art', label: 'Art & Painting' },
  ]

  readonly activeFilter = signal('all')
  readonly windowStart = signal(0)
  readonly activeIndex = signal(0)

  readonly filteredDistricts = computed(() => {
    const f = this.activeFilter()
    if (f === 'all') return this.allDistricts
    if (f === 'handloom') return this.allDistricts.filter(d => d.route === '/sarees')
    if (f === 'metal') return this.allDistricts.filter(d => /dhokra|brass|silver|metal/i.test(d.primarySpeciality))
    if (f === 'natural') return this.allDistricts.filter(d => /bamboo|cane|grass|sabai|paddy/i.test(d.primarySpeciality))
    if (f === 'art') return this.allDistricts.filter(d => /pattachitra|palm|stone|wood/i.test(d.primarySpeciality))
    return this.allDistricts.filter(d => d.route === '/handicrafts')
  })

  readonly visibleWindow = computed(() => {
    const list = this.filteredDistricts()
    const start = this.windowStart()
    return list.slice(start, start + 5)
  })

  formatIndex(n: number): string {
    return n < 10 ? `0${n}` : `${n}`
  }

  themeFor(d: DistrictRecord) {
    return getDistrictTheme(d)
  }

  selectFilter(id: string): void {
    this.activeFilter.set(id)
    this.windowStart.set(0)
    this.activeIndex.set(0)
  }

  activate(index: number): void {
    this.activeIndex.set(index)
  }

  onPointerEnter(event: PointerEvent, index: number): void {
    if (event.pointerType === 'mouse') {
      this.activeIndex.set(index)
    }
  }

  prevSlide(): void {
    if (this.activeIndex() > 0) {
      this.activeIndex.set(this.activeIndex() - 1)
    } else if (this.windowStart() > 0) {
      this.windowStart.set(Math.max(0, this.windowStart() - 1))
    }
  }

  nextSlide(): void {
    const win = this.visibleWindow()
    if (this.activeIndex() < win.length - 1) {
      this.activeIndex.set(this.activeIndex() + 1)
    } else if (this.windowStart() + 5 < this.filteredDistricts().length) {
      this.windowStart.set(this.windowStart() + 1)
    }
  }
}
