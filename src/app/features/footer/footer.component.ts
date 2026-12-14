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
  readonly wordmark = `${import.meta.env.BASE_URL}images/odop-logo.webp`
  readonly templeImage = `${import.meta.env.BASE_URL}images/footer/jagannath-temple-footer.png`
  readonly wordmarkMissing = signal(false)
  readonly signedUp = signal(false)
  readonly expandedColumn = signal<number | null>(null)
  readonly floralMotifs = [
    { src: `${import.meta.env.BASE_URL}images/footer/motif-2.png`, top: '3%', left: '2%', size: 44, rotate: 0 },
    { src: `${import.meta.env.BASE_URL}images/footer/motif-1.png`, top: '9%', left: '6%', size: 22, rotate: 15 },
    { src: `${import.meta.env.BASE_URL}images/footer/motif-3.png`, top: '4%', left: '11%', size: 30, rotate: -10 },
    { src: `${import.meta.env.BASE_URL}images/footer/motif-1.png`, top: '14%', left: '16%', size: 24, rotate: 8 },
    { src: `${import.meta.env.BASE_URL}images/footer/motif-2.png`, top: '5%', left: '21%', size: 36, rotate: 0 },
    { src: `${import.meta.env.BASE_URL}images/footer/motif-3.png`, top: '16%', left: '26%', size: 22, rotate: 18 },
    { src: `${import.meta.env.BASE_URL}images/footer/motif-1.png`, top: '4%', left: '31%', size: 28, rotate: -12 },
    { src: `${import.meta.env.BASE_URL}images/footer/motif-2.png`, top: '12%', left: '36%', size: 42, rotate: 0 },
    { src: `${import.meta.env.BASE_URL}images/footer/motif-3.png`, top: '3%', left: '42%', size: 26, rotate: 14 },
    { src: `${import.meta.env.BASE_URL}images/footer/motif-1.png`, top: '17%', left: '47%', size: 22, rotate: -16 },
    { src: `${import.meta.env.BASE_URL}images/footer/motif-2.png`, top: '6%', left: '52%', size: 38, rotate: 0 },
    { src: `${import.meta.env.BASE_URL}images/footer/motif-3.png`, top: '15%', left: '57%', size: 24, rotate: 20 },
    { src: `${import.meta.env.BASE_URL}images/footer/motif-1.png`, top: '4%', left: '62%', size: 30, rotate: -8 },
    { src: `${import.meta.env.BASE_URL}images/footer/motif-2.png`, top: '13%', left: '68%', size: 46, rotate: 0 },
    { src: `${import.meta.env.BASE_URL}images/footer/motif-3.png`, top: '5%', left: '74%', size: 24, rotate: 12 },
    { src: `${import.meta.env.BASE_URL}images/footer/motif-1.png`, top: '18%', left: '79%', size: 22, rotate: -14 },
    { src: `${import.meta.env.BASE_URL}images/footer/motif-2.png`, top: '4%', left: '84%', size: 38, rotate: 0 },
    { src: `${import.meta.env.BASE_URL}images/footer/motif-3.png`, top: '14%', left: '89%', size: 26, rotate: 18 },
    { src: `${import.meta.env.BASE_URL}images/footer/motif-1.png`, top: '6%', left: '94%', size: 32, rotate: -10 },
    { src: `${import.meta.env.BASE_URL}images/footer/motif-3.png`, top: '24%', left: '4%', size: 26, rotate: 10 },
    { src: `${import.meta.env.BASE_URL}images/footer/motif-1.png`, top: '30%', left: '10%', size: 20, rotate: -18 },
    { src: `${import.meta.env.BASE_URL}images/footer/motif-2.png`, top: '26%', left: '18%', size: 30, rotate: 0 },
    { src: `${import.meta.env.BASE_URL}images/footer/motif-3.png`, top: '34%', left: '24%', size: 22, rotate: 15 },
    { src: `${import.meta.env.BASE_URL}images/footer/motif-1.png`, top: '25%', left: '32%', size: 26, rotate: -8 },
    { src: `${import.meta.env.BASE_URL}images/footer/motif-3.png`, top: '33%', left: '39%', size: 24, rotate: 22 },
    { src: `${import.meta.env.BASE_URL}images/footer/motif-2.png`, top: '27%', left: '45%', size: 32, rotate: 0 },
    { src: `${import.meta.env.BASE_URL}images/footer/motif-1.png`, top: '35%', left: '53%', size: 20, rotate: 12 },
    { src: `${import.meta.env.BASE_URL}images/footer/motif-3.png`, top: '24%', left: '60%', size: 28, rotate: -15 },
    { src: `${import.meta.env.BASE_URL}images/footer/motif-1.png`, top: '32%', left: '66%', size: 22, rotate: 16 },
    { src: `${import.meta.env.BASE_URL}images/footer/motif-2.png`, top: '26%', left: '74%', size: 30, rotate: 0 },
    { src: `${import.meta.env.BASE_URL}images/footer/motif-3.png`, top: '34%', left: '81%', size: 24, rotate: -12 },
    { src: `${import.meta.env.BASE_URL}images/footer/motif-1.png`, top: '25%', left: '88%', size: 26, rotate: 14 },
    { src: `${import.meta.env.BASE_URL}images/footer/motif-3.png`, top: '31%', left: '94%', size: 22, rotate: -20 },
    { src: `${import.meta.env.BASE_URL}images/footer/motif-1.png`, top: '40%', left: '14%', size: 20, rotate: 8 },
    { src: `${import.meta.env.BASE_URL}images/footer/motif-3.png`, top: '41%', left: '49%', size: 22, rotate: -10 },
    { src: `${import.meta.env.BASE_URL}images/footer/motif-1.png`, top: '39%', left: '77%', size: 20, rotate: 12 },
  ]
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
