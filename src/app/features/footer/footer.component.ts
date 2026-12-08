import { NgTemplateOutlet } from '@angular/common'
import { ChangeDetectionStrategy, Component, ViewChild, signal } from '@angular/core'
import { RouterLink } from '@angular/router'
import { footerColumns, footerPolicies, footerSocial } from '../../core/data/footer.data'
import type { FooterLink } from '../../core/models/editorial.model'
import { InfoDialogComponent } from '../../shared/components/info-dialog/info-dialog.component'
import template from './footer.component.html?raw'
import '../../../styles/footer.scss'

@Component({
  selector: 'odop-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet, InfoDialogComponent, RouterLink],
  template,
})
export class FooterComponent {
  readonly columns = footerColumns
  readonly social = footerSocial
  readonly policies = footerPolicies
  readonly year = new Date().getFullYear()
  readonly wordmark = `${import.meta.env.BASE_URL}images/odop-logo.svg`
  readonly templeImage = `${import.meta.env.BASE_URL}images/footer/jagannath-temple-footer.png`
  readonly wordmarkMissing = signal(false)
  readonly signedUp = signal(false)
  readonly expandedColumn = signal<number | null>(null)
  @ViewChild(InfoDialogComponent) private dialog?: InfoDialogComponent

  toggleColumn(index: number) {
    this.expandedColumn.update((current) => (current === index ? null : index))
  }

  openInfo(link: FooterLink, event: Event) {
    this.dialog?.open({ title: link.label, body: link.detail ?? '' }, event)
  }

  openSocialInfo(label: string, event: Event) {
    this.dialog?.open(
      {
        title: label,
        body: 'The official ODOP social account has not been linked in this preview.',
      },
      event,
    )
  }

  signup(event: SubmitEvent, input: HTMLInputElement) {
    event.preventDefault()
    if (!input.reportValidity()) return
    this.signedUp.set(true)
    input.value = ''
  }
}
