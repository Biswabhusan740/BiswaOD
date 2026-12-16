import { Injectable, signal } from '@angular/core'

const BUYER_AUTH_KEY = 'odop_buyer_user'

function readStoredBuyer(): string | null {
  try {
    return typeof localStorage !== 'undefined' ? localStorage.getItem(BUYER_AUTH_KEY) : null
  } catch {
    return null
  }
}

@Injectable({ providedIn: 'root' })
export class BuyerAuthModalService {
  private readonly initialUser = readStoredBuyer()

  readonly isOpen = signal(false)
  readonly isLoggedIn = signal(Boolean(this.initialUser))
  readonly userLabel = signal<string | null>(this.initialUser)

  open(): void {
    this.isOpen.set(true)
  }

  close(): void {
    this.isOpen.set(false)
  }

  completeLogin(label: string): void {
    this.isLoggedIn.set(true)
    this.userLabel.set(label)
    try {
      localStorage.setItem(BUYER_AUTH_KEY, label)
    } catch {}
  }

  logout(): void {
    this.isLoggedIn.set(false)
    this.userLabel.set(null)
    try {
      localStorage.removeItem(BUYER_AUTH_KEY)
    } catch {}
  }
}
