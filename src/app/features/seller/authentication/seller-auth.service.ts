import { Injectable, computed, isDevMode, signal } from '@angular/core'
import { Observable, of, throwError } from 'rxjs'
import { delay } from 'rxjs/operators'

export interface OtpRequestResponse {
  challengeId: string
  expiresInSeconds: number
  resendAfterSeconds: number
  simulated?: boolean
}

export interface OtpVerificationResponse {
  verified: boolean
  reason?: 'invalid' | 'expired' | 'too_many_attempts' | 'network_error'
  message?: string
}

export type AuthLanguage = 'en' | 'or'
export type ContactMethod = 'mobile' | 'email'
export type AuthFlowMode = 'register' | 'login' | 'recover'

export type SellerApplicationStatus =
  | 'not_registered'
  | 'draft'
  | 'pending_review'
  | 'under_review'
  | 'action_required'
  | 'approved'
  | 'activated'
  | 'rejected'

export interface SellerApplicationRecord {
  referenceId: string
  applicantName: string
  category: string
  mobile: string
  status: SellerApplicationStatus
}

export interface PendingAuthSession {
  mode: AuthFlowMode
  fullName: string
  method: ContactMethod
  contactValue: string
}

@Injectable({ providedIn: 'root' })
export class SellerAuthService {
  readonly language = signal<AuthLanguage>('en')
  readonly pendingSession = signal<PendingAuthSession | null>(null)
  readonly isAuthenticated = signal(false)
  readonly sellerApplication = signal<SellerApplicationRecord | null>(null)
  readonly hasSubmittedApplication = computed(() => {
    const app = this.sellerApplication()
    return app !== null && app.status !== 'not_registered' && app.status !== 'draft'
  })

  recordSubmittedApplication(record: SellerApplicationRecord): void {
    this.sellerApplication.set(record)
  }

  readonly maskedContact = computed(() => {
    const session = this.pendingSession()
    if (!session) return ''
    const val = session.contactValue.trim()
    if (session.method === 'mobile') {
      const digits = val.replace(/\D/g, '')
      if (digits.length >= 4) {
        return `+91 ••••• •${digits.slice(-4)}`
      }
      return `+91 ${val}`
    }
    const [local, domain] = val.split('@')
    if (!domain) return val
    const visible = local.slice(0, 2)
    return `${visible}••••@${domain}`
  })

  requestOtp(contact: string): Observable<OtpRequestResponse> {
    if (!isDevMode()) {
      return throwError(() => new Error('OTP delivery service is not yet connected in production.'))
    }
    const challengeId = `dev-${Date.now()}-${contact.slice(-4)}`
    return of({
      challengeId,
      expiresInSeconds: 300,
      resendAfterSeconds: 30,
      simulated: true,
    }).pipe(delay(350))
  }

  verifyOtpChallenge(challengeId: string, otp: string): Observable<OtpVerificationResponse> {
    if (!isDevMode()) {
      return throwError(() => new Error('OTP verification service is not yet connected in production.'))
    }
    if (!challengeId || !/^\d{6}$/.test(otp)) {
      return of({
        verified: false,
        reason: 'invalid' as const,
        message: 'Please enter a valid 6-digit verification code.',
      }).pipe(delay(250))
    }
    if (otp === '000000') {
      return of({
        verified: false,
        reason: 'invalid' as const,
        message: 'Incorrect OTP. Please check the code and try again.',
      }).pipe(delay(250))
    }
    if (otp === '999999') {
      return of({
        verified: false,
        reason: 'expired' as const,
        message: 'This OTP has expired. Please request a new code.',
      }).pipe(delay(250))
    }
    return of({ verified: true }).pipe(delay(300))
  }

  resendOtp(challengeId: string): Observable<OtpRequestResponse> {
    return this.requestOtp(challengeId)
  }

  setLanguage(lang: AuthLanguage): void {
    this.language.set(lang)
  }

  startOtpSession(session: PendingAuthSession): void {
    this.pendingSession.set(session)
  }

  /**
   * Frontend-only simulated OTP verification.
   * Accepts any 6-digit code except "000000" (used to demonstrate invalid OTP state).
   */
  verifyOtp(code: string): { ok: boolean; error?: 'invalid' | 'expired' } {
    if (code === '000000') {
      return { ok: false, error: 'invalid' }
    }
    if (code === '999999') {
      return { ok: false, error: 'expired' }
    }
    this.isAuthenticated.set(true)
    return { ok: true }
  }

  clearSession(): void {
    this.pendingSession.set(null)
    this.isAuthenticated.set(false)
  }
}
