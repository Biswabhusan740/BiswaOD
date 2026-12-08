import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core'
import { RouterLink } from '@angular/router'
import { ChevronRight, LucideAngularModule } from 'lucide-angular'
import type { MegaMenuData } from '../../core/data/taxonomy.data'
import template from './mega-menu.component.html?raw'

@Component({
  selector: 'odop-mega-menu',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideAngularModule, RouterLink],
  template,
})
export class MegaMenuComponent {
  @Input({ required: true }) menu!: MegaMenuData
  @Output() closed = new EventEmitter<void>()

  readonly ChevronRight = ChevronRight
}
