import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  type ElementRef,
  ViewChild,
  inject,
  signal,
} from '@angular/core'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ChevronLeft, ChevronRight, LucideAngularModule } from 'lucide-angular'
import template from './hero-carousel.component.html?raw'
import './hero-carousel.component.scss'

gsap.registerPlugin(ScrollTrigger)

interface CampaignSlideItem {
  id: string
  campaign: string
  displayWord: string
  headline: string
  accent: string
  scriptSubtitle?: string
  isLightEditorial?: boolean
  description: string
  image: string
  alt: string
}

const SECONDARY_SLIDES: readonly CampaignSlideItem[] = [
  {
    id: 'traditional-clothing',
    campaign: 'Traditional Clothing',
    displayWord: 'HERITAGE',
    headline: 'Traditional Sarees &',
    accent: 'Handloom Weaves',
    scriptSubtitle: 'For Every Celebration',
    isLightEditorial: true,
    description: 'Handpicked Sambalpuri ikat & Bomkai silk weaves crafted by Odisha’s master weavers.',
    image: '/images/hero/slide-clothing.webp',
    alt: 'Two Indian models in a sunlit Odisha sandstone palace wearing Sambalpuri ikat and Bomkai silk sarees',
  },
  {
    id: 'handicrafts',
    campaign: 'Handicrafts',
    displayWord: 'CRAFT',
    headline: 'Crafted by Hand.',
    accent: 'Cherished Forever.',
    description: 'Pattachitra scroll paintings, lost-wax Dhokra brass and terracotta shaped by master hands.',
    image: '/images/hero/slide-handicrafts.webp',
    alt: 'Editorial still-life of Jagannath Pattachitra scroll, Dhokra brass sculpture, sandstone relief and terracotta vessel',
  },
  {
    id: 'exclusive-offers',
    campaign: 'Exclusive Offers',
    displayWord: 'CURATED',
    headline: 'Timeless Craft.',
    accent: 'Exceptional Value.',
    description: 'Explore seasonal highlights across Odisha’s signature handlooms and handcrafted décor.',
    image: '/images/hero/slide-offers.webp',
    alt: 'Folded crimson, ivory and gold zari Sambalpuri ikat silk sarees with Dhokra brass figurine',
  },
  {
    id: 'artisans',
    campaign: 'Artisans',
    displayWord: 'ARTISANS',
    headline: 'From Their Hands',
    accent: 'to Your Home.',
    description: 'Meet the weaving communities and craftspeople preserving Odisha’s living heritage.',
    image: '/images/hero/slide-artisans.webp',
    alt: 'Master Odisha handloom weaver working at a wooden pit loom with crimson and gold threads',
  },
]

@Component({
  selector: 'odop-hero-carousel',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideAngularModule],
  template,
})
export class HeroCarouselComponent implements AfterViewInit {
  readonly secondarySlides = SECONDARY_SLIDES
  readonly totalSlides = 1 + SECONDARY_SLIDES.length
  readonly activeIndex = signal(0)
  readonly hovered = signal(false)
  readonly ChevronLeft = ChevronLeft
  readonly ChevronRight = ChevronRight

  @ViewChild('heroRoot', { static: true }) private heroRoot!: ElementRef<HTMLElement>
  @ViewChild('sliderTrack', { static: true }) private sliderTrack!: ElementRef<HTMLElement>

  private readonly destroyRef = inject(DestroyRef)
  private gsapCtx?: gsap.Context
  private autoplayTimer?: number
  private intersectionObserver?: IntersectionObserver
  private ambientLightTween?: gsap.core.Tween
  private topLightTween?: gsap.core.Tween
  private inViewport = true
  private swipeStart?: { x: number; y: number }

  constructor() {
    this.destroyRef.onDestroy(() => {
      window.clearInterval(this.autoplayTimer)
      this.intersectionObserver?.disconnect()
      this.gsapCtx?.revert()
    })
  }

  ngAfterViewInit() {
    this.startAutoplay()
    const root = this.heroRoot.nativeElement
    this.intersectionObserver = new IntersectionObserver(([entry]) => {
      const inViewport = entry.isIntersecting
      if (this.inViewport === inViewport) return

      this.inViewport = inViewport
      if (inViewport) {
        this.ambientLightTween?.resume()
        this.topLightTween?.resume()
        this.startAutoplay()
      } else {
        window.clearInterval(this.autoplayTimer)
        this.autoplayTimer = undefined
        this.ambientLightTween?.pause()
        this.topLightTween?.pause()
      }
    })
    this.intersectionObserver.observe(root)

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    this.gsapCtx = gsap.context(() => {
      this.ambientLightTween = gsap.to('.ambient-light', {
        opacity: 0.65,
        scale: 1.08,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      this.topLightTween = gsap.to('.top-light', {
        opacity: 0.35,
        x: 25,
        duration: 8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.fromTo(
        '.hero-display-stack',
        { clipPath: 'inset(0 0 100% 0)', opacity: 0 },
        { clipPath: 'inset(0 0 0% 0)', opacity: 1, duration: 1.1, clearProps: 'clipPath,opacity' },
        0.1,
      )
      tl.fromTo(
        '.hero-model-secondary',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1.0, clearProps: 'opacity,transform' },
        0.2,
      )
      tl.fromTo(
        '.hero-model-primary',
        { opacity: 0, scale: 1.03 },
        { opacity: 1, scale: 1, duration: 1.05, ease: 'power2.out', clearProps: 'opacity,transform' },
        0.28,
      )
      tl.fromTo(
        '.hero-editorial-copy > *',
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, clearProps: 'opacity,transform' },
        0.4,
      )

      const parallaxTrigger: ScrollTrigger.Vars = {
        trigger: root,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.6,
      }
      gsap.to('.hero-background', { yPercent: 5, ease: 'none', scrollTrigger: parallaxTrigger })
      gsap.to('.hero-display-stack', { yPercent: -10, ease: 'none', scrollTrigger: parallaxTrigger })
      gsap.to('.hero-model-secondary', { yPercent: 5, ease: 'none', scrollTrigger: parallaxTrigger })
      gsap.to('.hero-model-primary', { yPercent: 3, ease: 'none', scrollTrigger: parallaxTrigger })
      gsap.to('.hero-campaign-bg img', { yPercent: 6, ease: 'none', scrollTrigger: parallaxTrigger })
    }, root)
  }

  goTo(index: number) {
    const wrapped = (index + this.totalSlides) % this.totalSlides
    if (wrapped === this.activeIndex()) return
    this.activeIndex.set(wrapped)
    this.slideTo(wrapped)
  }

  step(delta: number) {
    this.goTo(this.activeIndex() + delta)
  }

  onKey(event: KeyboardEvent) {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      this.step(1)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      this.step(-1)
    }
  }

  beginSwipe(event: TouchEvent) {
    const touch = event.touches[0]
    if (touch) this.swipeStart = { x: touch.clientX, y: touch.clientY }
  }

  cancelSwipe() {
    this.swipeStart = undefined
  }

  endSwipe(event: TouchEvent) {
    const touch = event.changedTouches[0]
    const start = this.swipeStart
    this.swipeStart = undefined
    if (!touch || !start) return

    const dx = touch.clientX - start.x
    const dy = touch.clientY - start.y
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
      this.step(dx < 0 ? 1 : -1)
    }
  }

  private startAutoplay() {
    window.clearInterval(this.autoplayTimer)
    this.autoplayTimer = window.setInterval(() => {
      if (!this.hovered() && !document.hidden) {
        this.step(1)
      }
    }, 6500)
  }

  private slideTo(index: number) {
    const track = this.sliderTrack.nativeElement
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(track, { xPercent: -100 * index })
      return
    }
    gsap.to(track, {
      xPercent: -100 * index,
      duration: 0.65,
      ease: 'power2.inOut',
    })
  }
}
