import { AfterViewInit, Directive, ElementRef, Input, OnDestroy, inject } from '@angular/core'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

@Directive({
  selector: '[odopParallax]',
})
export class ParallaxDirective implements AfterViewInit, OnDestroy {
  @Input('odopParallax') yPercent = 8

  private readonly el = inject(ElementRef<HTMLElement>)
  private tween?: gsap.core.Tween

  ngAfterViewInit() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const element = this.el.nativeElement
    element.classList.add('odop-parallax-layer')
    this.tween = gsap.to(element, {
      '--odop-parallax-y': `${this.yPercent}%`,
      ease: 'none',
      scrollTrigger: {
        trigger: element,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.6,
      },
    })
  }

  ngOnDestroy() {
    this.tween?.scrollTrigger?.kill()
    this.tween?.kill()
    this.el.nativeElement.classList.remove('odop-parallax-layer')
    this.el.nativeElement.style.removeProperty('--odop-parallax-y')
  }
}
