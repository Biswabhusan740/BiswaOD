import {
  ChangeDetectionStrategy,
  Component,
  type ElementRef,
  Input,
  ViewChild,
  signal,
} from '@angular/core'
import type { DialogContent } from '../../../core/models/editorial.model'

@Component({
  selector: 'odop-info-dialog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <dialog
      #dialogEl
      class="story-dialog"
      [attr.aria-labelledby]="headingId"
      (close)="handleClose()"
    >
      <button
        type="button"
        class="dialog-close text-link"
        autofocus
        (click)="dialogEl.close()"
      >
        Close
      </button>
      @if (content(); as active) {
        <h2 [id]="headingId">{{ active.title }}</h2>
        <p>{{ active.body }}</p>
      }
    </dialog>
  `,
})
export class InfoDialogComponent {
  @Input() headingId = 'info-dialog-heading'
  @ViewChild('dialogEl', { static: true }) private dialogRef!: ElementRef<HTMLDialogElement>
  readonly content = signal<DialogContent | null>(null)
  private returnFocus: HTMLElement | null = null

  open(content: DialogContent, event?: Event) {
    this.returnFocus = (event?.currentTarget as HTMLElement | null) ?? null
    this.content.set(content)
    this.dialogRef.nativeElement.showModal()
  }

  handleClose() {
    this.content.set(null)
    this.returnFocus?.focus()
    this.returnFocus = null
  }
}
