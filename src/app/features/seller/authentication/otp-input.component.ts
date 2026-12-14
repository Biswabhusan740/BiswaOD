import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  QueryList,
  SimpleChanges,
  ViewChildren,
  computed,
  signal,
} from '@angular/core'

@Component({
  selector: 'app-otp-input',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="otp-box-row" role="group" aria-label="6-digit verification code">
      @for (idx of indices; track idx) {
        <input
          #otpBox
          type="text"
          inputmode="numeric"
          [attr.autocomplete]="idx === 0 ? 'one-time-code' : 'off'"
          maxlength="1"
          class="otp-digit-box"
          [class.is-invalid]="invalid"
          [class.is-filled]="otpDigits()[idx] !== ''"
          [value]="otpDigits()[idx]"
          [attr.aria-label]="'OTP digit ' + (idx + 1)"
          (input)="onDigitInput(idx, $event)"
          (keydown)="onKeyDown(idx, $event)"
          (paste)="onPaste($event)"
          (focus)="onFocus($event)"
        />
      }
    </div>
  `,
  styles: [
    `
      .otp-box-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        width: 100%;
      }

      .otp-digit-box {
        flex: 1 1 0;
        min-width: 0;
        max-width: 60px;
        height: 64px;
        border-radius: 12px;
        background: #ffffff;
        border: 1px solid #ddd0bc;
        color: #2c1814;
        font-size: 24px;
        font-weight: 500;
        line-height: 1;
        text-align: center;
        outline: none;
        transition: border-color 0.18s ease, box-shadow 0.18s ease;
        padding: 0;
      }

      .otp-digit-box:focus,
      .otp-digit-box.is-filled:focus {
        border: 1.5px solid #581519;
        box-shadow: 0 0 0 3px rgba(88, 21, 25, 0.14);
      }

      .otp-digit-box.is-invalid {
        border-color: #b91c1c;
      }

      @media (max-width: 480px) {
        .otp-box-row {
          gap: 8px;
        }

        .otp-digit-box {
          height: 52px;
          font-size: 20px;
          border-radius: 10px;
        }
      }
    `,
  ],
})
export class OtpInputComponent implements OnChanges {
  @Input() value = ''
  @Input() invalid = false
  @Input() disabled = false
  @Output() valueChange = new EventEmitter<string>()

  @ViewChildren('otpBox') private readonly boxes!: QueryList<ElementRef<HTMLInputElement>>

  readonly indices = [0, 1, 2, 3, 4, 5] as const
  readonly otpDigits = signal<string[]>(['', '', '', '', '', ''])
  readonly otpValue = computed(() => this.otpDigits().join(''))

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['value']) {
      const incoming = (this.value ?? '').replace(/\D/g, '').slice(0, 6)
      if (incoming === '' && this.otpValue() !== '') {
        this.otpDigits.set(['', '', '', '', '', ''])
        setTimeout(() => this.focusBox(0), 0)
      }
    }
  }

  onFocus(event: FocusEvent): void {
    const inputEl = event.target as HTMLInputElement
    inputEl.select()
  }

  onDigitInput(index: number, event: Event): void {
    const inputEl = event.target as HTMLInputElement
    const clean = inputEl.value.replace(/\D/g, '').slice(-1)
    inputEl.value = clean

    this.otpDigits.update((prev) => prev.map((d, i) => (i === index ? clean : d)))
    this.valueChange.emit(this.otpValue())

    if (clean && index < 5) {
      this.focusBox(index + 1)
    }
  }

  onKeyDown(index: number, event: KeyboardEvent): void {
    if (event.key === 'Backspace') {
      event.preventDefault()
      const current = this.otpDigits()[index]
      if (current !== '') {
        this.otpDigits.update((prev) => prev.map((d, i) => (i === index ? '' : d)))
        this.valueChange.emit(this.otpValue())
      } else if (index > 0) {
        this.otpDigits.update((prev) => prev.map((d, i) => (i === index - 1 ? '' : d)))
        this.valueChange.emit(this.otpValue())
        this.focusBox(index - 1)
      }
      return
    }

    if (event.key === 'Delete') {
      event.preventDefault()
      this.otpDigits.update((prev) => prev.map((d, i) => (i === index ? '' : d)))
      this.valueChange.emit(this.otpValue())
      return
    }

    if (event.key === 'ArrowLeft' && index > 0) {
      event.preventDefault()
      this.focusBox(index - 1)
      return
    }

    if (event.key === 'ArrowRight' && index < 5) {
      event.preventDefault()
      this.focusBox(index + 1)
    }
  }

  onPaste(event: ClipboardEvent): void {
    event.preventDefault()
    const pasted = event.clipboardData?.getData('text').replace(/\D/g, '').slice(0, 6) ?? ''
    if (!pasted) return
    const next = this.indices.map((i) => pasted[i] ?? '')
    this.otpDigits.set(next)
    this.valueChange.emit(this.otpValue())
    const targetIdx = Math.min(pasted.length, 5)
    setTimeout(() => this.focusBox(targetIdx), 0)
  }

  private focusBox(index: number): void {
    const el = this.boxes?.get(index)?.nativeElement
    if (el) {
      el.focus()
      el.select()
    }
  }
}
