import { ChangeDetectionStrategy, Component, signal } from '@angular/core'
import { RouterLink } from '@angular/router'
import template from './seller-marketplace.component.html?raw'
import styles from './seller-marketplace.component.scss?inline'

interface SellerCategory {
  id: string
  title: string
  image: string
  position: string
}

@Component({
  selector: 'app-seller-marketplace',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template,
  styles: [styles],
})
export class SellerMarketplaceComponent {
  activeIndex = signal(3)

  // Change to 'dark' for the burgundy version.
  theme: 'light' | 'dark' = 'light'

  sellers: SellerCategory[] = [
    {
      id: 'individual-weaver',
      title: 'Individual Weaver',
      image: '/images/seller-hero-weaver.webp',
      position: '50% 40%',
    },
    {
      id: 'individual-artisan',
      title: 'Individual Artisan',
      image: '/images/artisan-stage-creation.webp',
      position: '50% 50%',
    },
    {
      id: 'self-help-group',
      title: 'Self-Help Group',
      image: '/images/seller-advantage/wider-market-reach.webp',
      position: '50% 40%',
    },
    {
      id: 'cooperative-society',
      title: 'Cooperative Society',
      image: '/images/loom-hero.webp',
      position: '50% 40%',
    },
    {
      id: 'producer-group',
      title: 'Producer Group',
      image: '/images/artisan-stage-weaving.webp',
      position: '50% 45%',
    },
    {
      id: 'msme',
      title: 'MSME',
      image: '/images/seller-advantage/digital-product-catalogue.webp',
      position: '50% 50%',
    },
    {
      id: 'other-eligible-entity',
      title: 'Other Eligible Entity',
      image: '/images/seller-advantage/verified-seller-identity.webp',
      position: '50% 40%',
    },
  ]

  activate(index: number): void {
    this.activeIndex.set(index)
  }
}
