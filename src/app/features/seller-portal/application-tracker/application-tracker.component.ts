import { ChangeDetectionStrategy, Component, OnDestroy, inject, signal } from '@angular/core'
import { RouterLink } from '@angular/router'
import { SellerPortalService } from '../services/seller-portal.service'

interface TrackDoc {
  name: string
  description: string
  status: 'verified' | 'rejected' | 'pending'
  remark?: string
}

const STAGE_STEPS = [
  { label: ['Application', 'Submitted'],    done: true,    active: false },
  { label: ['Document', 'Verification'],    done: true,    active: false },
  { label: ['Departmental', 'Review'],      done: false,   active: true  },
  { label: ['Application', 'Approval'],     done: false,   active: false },
  { label: ['Account', 'Activation'],       done: false,   active: false },
]

const REJECTED_DOCS: TrackDoc[] = [
  {
    name: 'Bank Account Proof',
    description: 'Current Account Passbook / Cancelled Cheque / Bank Statement (last 6 months)',
    status: 'rejected',
    remark: 'The uploaded document is unclear and the account holder name does not match the applicant name. Please upload a clear and valid copy.',
  },
]

const VERIFIED_DOCS: TrackDoc[] = [
  { name: 'Identity Proof',    description: 'Aadhaar Card / PAN Card',                  status: 'verified' },
  { name: 'Address Proof',     description: 'Aadhaar Card / Voter ID / Utility Bill',   status: 'verified' },
  { name: 'Artisan Certificate', description: 'Issued by Competent Authority / Board',  status: 'verified' },
]

const ACTIVITY = [
  { label: 'Document verification in progress', date: '12 Jan 2025, 11:24 AM', active: true },
  { label: 'Application submitted',             date: '10 Jan 2025, 04:37 PM', active: false },
]

@Component({
  selector: 'odop-application-tracker',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <div class="at-page">
      <div class="at-bg-art" aria-hidden="true">
        <img src="/images/artisan-temple-sketch.webp" alt="" />
      </div>

      <div class="at-brand-bar">
        <div class="at-container at-brand-row">
          <div class="at-brand">
            <img src="/images/odop-logo.png" alt="ODOP Odisha — One District One Product" style="height: 44px; width: auto;" />
          </div>
          <a class="at-back-link" routerLink="/become-a-seller">
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M12 4 6 10l6 6"/></svg>
            Become a Seller
          </a>
        </div>
      </div>

      <main class="at-container at-main" id="at-main">
        <div class="at-page-head">
          <h1 class="at-heading">Track Your Application</h1>
        </div>

        <div class="at-divider-ornament" aria-hidden="true">
          <span class="at-divider-line"></span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" class="at-divider-icon"><path d="M12 2l3 3-3 3-3-3zm0 14l3 3-3 3-3-3zm10-7l-3 3 3 3 3-3zm-20 0l3 3-3 3-3-3z"/></svg>
          <span class="at-divider-line"></span>
        </div>

        @if (verificationPhase() === 'activated') {
          <section
            style="background:#FFFCF7;border:1px solid #DDD0BC;border-radius:18px;padding:36px 28px;text-align:center;max-width:620px;margin:0 auto 28px;"
            aria-label="Account Approved"
          >
            <div style="width:68px;height:68px;border-radius:50%;background:#E5ECD9;color:#23633A;display:inline-flex;align-items:center;justify-content:center;font-size:32px;margin-bottom:14px;">
              ✓
            </div>
            <p style="margin:0 0 6px;font-size:14px;font-weight:700;color:#B88A50;letter-spacing:0.04em;text-transform:uppercase;">
              Happy Selling! 😊
            </p>
            <h2 style="margin:0 0 10px;font-family:var(--font-serif,Georgia,serif);font-size:32px;color:#581519;">
              Your Account Is Approved!
            </h2>
            <p style="margin:0 0 22px;font-size:15px;color:#6B4F45;line-height:1.55;">
              Congratulations, <strong>{{ portal.profile().name }}</strong>! Your seller account is now active.
              It's time to showcase your craft and grow your business with ODOP.
            </p>
            <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;background:#F8F2E8;border:1px solid #EEE5D6;border-radius:12px;padding:14px;margin-bottom:24px;text-align:left;">
              <div>
                <div style="font-size:11px;color:#6B4F45;text-transform:uppercase;font-weight:700;">Seller ID</div>
                <div style="font-size:14px;font-weight:700;color:#1E1210;">{{ portal.profile().sellerId }}</div>
              </div>
              <div>
                <div style="font-size:11px;color:#6B4F45;text-transform:uppercase;font-weight:700;">Application Ref</div>
                <div style="font-size:14px;font-weight:700;color:#1E1210;">{{ refNumber }}</div>
              </div>
              <div>
                <div style="font-size:11px;color:#6B4F45;text-transform:uppercase;font-weight:700;">Account Status</div>
                <div style="font-size:14px;font-weight:700;color:#23633A;">● Active</div>
              </div>
            </div>
            <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;margin-bottom:14px;">
              <a routerLink="/seller/dashboard" style="display:inline-flex;align-items:center;gap:8px;height:46px;padding:0 24px;border-radius:10px;background:#581519;color:#FFFCF7;font-weight:600;text-decoration:none;">
                Start Selling →
              </a>
              <a routerLink="/seller/dashboard" style="display:inline-flex;align-items:center;height:46px;padding:0 20px;border-radius:10px;border:1px solid #DDD0BC;background:#FFFCF7;color:#581519;font-weight:600;text-decoration:none;">
                Explore Our Seller Portal
              </a>
            </div>
            <a routerLink="/" style="font-size:13px;color:#6B4F45;text-decoration:underline;">Return to Homepage</a>
          </section>
        }

        <div class="at-layout">
          <div class="at-left">
            <section class="at-ref-bar" aria-label="Application reference and status">
              <div class="at-ref-block">
                <p class="at-ref-label">Application Reference Number</p>
                <div class="at-ref-row">
                  <p class="at-ref-number">{{ refNumber }}</p>
                  <button
                    type="button"
                    class="at-copy-btn"
                    aria-label="Copy application reference number"
                    (click)="copyRef()"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                  </button>
                </div>
                @if (copyMsg()) {
                  <p role="status" class="at-copy-msg">{{ copyMsg() }}</p>
                }
              </div>
              <div class="at-ref-sep" aria-hidden="true"></div>
              <div class="at-status-block">
                <span class="at-status-label">Application Status</span>
                <span class="at-badge at-badge--action">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="at-badge-icon" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 8v4m0 4h.01"/></svg>
                  {{ uploadedFile() ? 'Under Review' : 'Action Required' }}
                </span>
              </div>
            </section>

            <nav class="at-progress" aria-label="Application progress steps">
              <div class="at-progress-track" aria-hidden="true">
                <div class="at-progress-fill"></div>
              </div>
              @for (step of stages(); track step.label[0]; let i = $index) {
                <div class="at-step" [class.at-step--done]="step.done" [class.at-step--active]="step.active" [attr.aria-current]="step.active ? 'step' : null">
                  <div class="at-step-marker">
                    @if (step.done) {
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="at-step-check" aria-hidden="true"><path d="M5 13l4 4L19 7"/></svg>
                    } @else if (step.active) {
                      <div class="at-step-dot-pulse"></div>
                    } @else {
                      <div class="at-step-dot-empty"></div>
                    }
                  </div>
                  <div class="at-step-label">
                    @if (step.done) { <span class="sr-only">Completed: </span> }
                    {{ step.label[0] }}<br />{{ step.label[1] }}
                  </div>
                </div>
              }
            </nav>

            <section class="at-doc-section" aria-labelledby="at-attention-heading">
              <header class="at-doc-section-header at-doc-section-header--warning">
                <span class="at-section-bar at-section-bar--red" aria-hidden="true"></span>
                <div>
                  <h2 id="at-attention-heading" class="at-section-title">
                    {{ uploadedFile() ? 'Document Pending Review' : 'Documents Requiring Attention' }}
                  </h2>
                  <p class="at-section-desc">
                    {{ uploadedFile() ? 'A replacement document has been selected in this session.' : 'The following document needs to be re-uploaded for further processing.' }}
                  </p>
                </div>
              </header>

              <div class="at-doc-card-wrap">
                @for (doc of rejectedDocs(); track doc.name) {
                  <div class="at-doc-row">
                    <div class="at-doc-thumb at-doc-thumb--pdf">
                      <img src="/images/odop-checklist-mockup.png" alt="" class="at-doc-thumb-img" />
                      <span>PDF</span>
                    </div>
                    <div class="at-doc-info">
                      <div class="at-doc-name-row">
                        <div>
                          <h3 class="at-doc-name">{{ doc.name }}</h3>
                          <p class="at-doc-desc">{{ doc.description }}</p>
                        </div>
                        <span class="at-badge at-badge--rejected">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="at-badge-icon" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M15 9l-6 6M9 9l6 6"/></svg>
                          {{ uploadedFile() ? 'Pending review' : 'Rejected' }}
                        </span>
                      </div>
                      @if (doc.remark) {
                        <p class="at-remark">
                          @if (verificationPhase() === 'idle') {
                            <strong class="at-remark-label">Verification Remark:</strong>
                            {{ doc.remark }}
                          } @else if (verificationPhase() === 'uploading') {
                            <strong>Uploading {{ uploadedFile() }}...</strong> ({{ uploadProgress() }}%)
                          } @else if (verificationPhase() === 'uploaded') {
                            <strong>{{ uploadedFile() }}</strong> uploaded successfully. Preparing departmental review...
                          } @else if (verificationPhase() === 'under_review') {
                            <strong>{{ uploadedFile() }}</strong> is Under Review by the Puri District Nodal Officer...
                          } @else {
                            <strong>{{ uploadedFile() }}</strong> has been verified.
                          }
                        </p>
                      }
                    </div>
                    <div class="at-doc-upload-col">
                      <input
                        type="file"
                        [id]="'file-' + doc.name"
                        class="at-file-input"
                        accept=".pdf,.jpg,.jpeg,.png"
                        (change)="onFileSelect($event)"
                        [attr.aria-label]="'Upload replacement for ' + doc.name"
                      />
                      <label [for]="'file-' + doc.name" class="at-upload-btn">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                        Re-upload
                      </label>
                      <p class="at-upload-hint">PDF, JPG or PNG<br />(Max 5 MB)</p>
                      @if (uploadError()) {
                        <p role="alert" class="at-upload-error">{{ uploadError() }}</p>
                      }
                    </div>
                  </div>
                }
              </div>
            </section>

            <section class="at-doc-section" aria-labelledby="at-verified-heading">
              <header class="at-doc-section-header">
                <span class="at-section-bar at-section-bar--green" aria-hidden="true"></span>
                <div>
                  <h2 id="at-verified-heading" class="at-section-title">Verified Documents</h2>
                  <p class="at-section-desc">The following documents have been verified.</p>
                </div>
              </header>
              <ul class="at-verified-list">
                @for (doc of verifiedDocs(); track doc.name) {
                  <li class="at-verified-row">
                    <div class="at-doc-thumb at-doc-thumb--pdf at-doc-thumb--sm">
                      <img src="/images/odop-checklist-mockup.png" alt="" class="at-doc-thumb-img" />
                      <span>PDF</span>
                    </div>
                    <div class="at-verified-info">
                      <h3 class="at-doc-name">{{ doc.name }}</h3>
                      <p class="at-doc-desc">{{ doc.description }}</p>
                    </div>
                    <span class="at-badge at-badge--verified">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="at-badge-icon" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>
                      Verified
                    </span>
                    <button type="button" class="at-view-btn" (click)="viewDoc(doc.name)">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                      View
                    </button>
                  </li>
                }
              </ul>
            </section>
          </div>

          <aside class="at-sidebar" aria-label="Applicant information and support">
            <section class="at-side-card">
              <h2 class="at-side-title">Applicant Details</h2>
              <dl class="at-applicant-dl">
                <div><dt>Applicant Name</dt><dd>Rashmita Nayak</dd></div>
                <div><dt>Category</dt><dd>Artisan</dd></div>
                <div><dt>District</dt><dd>Puri, Odisha</dd></div>
                <div><dt>Applied On</dt><dd>10 Jan 2025</dd></div>
              </dl>
            </section>

            <section class="at-side-card">
              <h2 class="at-side-title">Recent Activity</h2>
              <ol class="at-activity-list">
                @for (evt of activity; track evt.label; let i = $index) {
                  <li class="at-activity-item">
                    <span class="at-activity-dot" [class.at-activity-dot--active]="evt.active" aria-hidden="true"></span>
                    <div>
                      <p class="at-activity-label">{{ evt.label }}</p>
                      <p class="at-activity-date">{{ evt.date }}</p>
                    </div>
                  </li>
                }
              </ol>
            </section>

            <section class="at-agent-card">
              <div class="at-agent-deco" aria-hidden="true">
                <img src="/assets/track-application/agent-textile.png" alt="" />
              </div>
              <div class="at-agent-body">
                <div class="at-agent-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="currentColor" class="at-agent-svg"><path d="M12 1a9 9 0 0 0-9 9v7c0 1.66 1.34 3 3 3h3v-8H5v-2c0-3.87 3.13-7 7-7s7 3.13 7 7v2h-4v8h4v1h-7v2h6c1.66 0 3-1.34 3-3V10a9 9 0 0 0-9-9z"/></svg>
                </div>
                <div>
                  <h2 class="at-agent-title">Our Agent</h2>
                  <p class="at-agent-desc">Facing an issue or unsure which document to upload? Our Agent will help.</p>
                </div>
              </div>
              <button type="button" class="at-agent-btn" (click)="openAgentDialog()">
                Talk to Our Agent
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5"/></svg>
              </button>
            </section>

            <section class="at-support-card">
              <div class="at-support-top">
                <div class="at-support-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.42 2 2 0 0 1 3.59 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.16 6.16l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                </div>
                <div>
                  <h2 class="at-support-title">Need Further Support?</h2>
                  <p class="at-support-sub">Reach out to our seller support team.</p>
                </div>
              </div>
              <div class="at-support-contacts">
                <a href="tel:+916741234567" class="at-support-link">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.42 2 2 0 0 1 3.59 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.16 6.16l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                  +91 674-1234567
                </a>
                <span class="at-support-sep" aria-hidden="true"></span>
                <a href="mailto:support@odopodisha.in" class="at-support-link">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 7 10-7"/></svg>
                  support&#64;odopodisha.in
                </a>
              </div>
            </section>
          </aside>
        </div>

        <div class="at-footer-actions">
          <button type="button" class="at-primary-btn" (click)="trackLatest()">
            Track Latest Status
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5"/></svg>
          </button>
          <a class="at-outline-btn" routerLink="/become-a-seller">Return to Homepage</a>
        </div>
      </main>

      <div class="at-ikat-band" aria-hidden="true"></div>
    </div>

    @if (dialog()) {
      <div class="at-dialog-backdrop" (click)="dialog.set(null)" role="presentation">
        <div class="at-dialog" role="dialog" [attr.aria-label]="dialogTitle()" (click)="$event.stopPropagation()">
          <div class="at-dialog-head">
            <h2 class="at-dialog-title">{{ dialogTitle() }}</h2>
            <button type="button" class="at-dialog-close" (click)="dialog.set(null)" autofocus>Close</button>
          </div>
          <div class="at-dialog-body">
            @if (dialog() === 'agent') {
              <p>Contact the seller support team for help with your documents. Include your reference number, <strong>{{ refNumber }}</strong>.</p>
              <a class="at-primary-btn" href="mailto:support@odopodisha.in?subject=Application%20support%3A%20ODOP-360194">Email seller support</a>
              <a class="at-outline-btn at-outline-btn--full" href="tel:+916741234567">Call +91 674-1234567</a>
            } @else if (dialog() === 'status') {
              <span class="at-badge at-badge--action">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="at-badge-icon" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 8v4m0 4h.01"/></svg>
                {{ uploadedFile() ? 'Under Review' : 'Action Required' }}
              </span>
              <p><strong>{{ refNumber }}</strong> · Departmental Review</p>
              <p class="at-dialog-muted">{{ uploadedFile() ? 'Your replacement is selected in this session only.' : 'Bank Account Proof still needs to be re-uploaded.' }} This is a prototype and does not fetch live status.</p>
            } @else {
              <span class="at-badge at-badge--verified">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="at-badge-icon" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>
                Verified
              </span>
              <p class="at-dialog-muted">Sample preview only. The original document is not available in this prototype.</p>
            }
          </div>
        </div>
      </div>
    }
  `,
})
export class ApplicationTrackerComponent implements OnDestroy {
  readonly portal = inject(SellerPortalService)
  readonly refNumber = 'ODOP-360194'
  readonly demoVerificationMode = true

  readonly stages = signal(STAGE_STEPS)
  readonly rejectedDocs = signal<TrackDoc[]>(REJECTED_DOCS)
  readonly verifiedDocs = signal<TrackDoc[]>(VERIFIED_DOCS)
  readonly activity = signal(ACTIVITY)

  readonly uploadedFile = signal<string>('')
  readonly uploadError = signal('')
  readonly uploadProgress = signal(0)
  readonly verificationPhase = signal<
    'idle' | 'uploading' | 'uploaded' | 'under_review' | 'verified' | 'approved' | 'activated'
  >('idle')
  readonly copyMsg = signal('')
  readonly dialog = signal<string | null>(null)

  private timers: ReturnType<typeof setTimeout>[] = []

  ngOnDestroy() {
    this.timers.forEach((t) => clearTimeout(t))
  }

  dialogTitle() {
    if (this.dialog() === 'agent') return 'Talk to Our Agent'
    if (this.dialog() === 'status') return 'Latest Application Status'
    return 'Document Preview'
  }

  async copyRef() {
    try {
      await navigator.clipboard.writeText(this.refNumber)
      this.copyMsg.set('Reference number copied.')
    } catch {
      this.copyMsg.set(`Copy unavailable. Use ${this.refNumber}.`)
    }
    setTimeout(() => this.copyMsg.set(''), 3000)
  }

  onFileSelect(event: Event) {
    const input = event.target as HTMLInputElement
    const file = input.files?.[0]
    input.value = ''
    if (!file) return
    if (!['application/pdf', 'image/jpeg', 'image/png'].includes(file.type) || file.size > 5_000_000) {
      this.uploadError.set('Choose a PDF, JPG or PNG file of 5 MB or less.')
      return
    }
    if (this.verificationPhase() !== 'idle') return

    this.uploadError.set('')
    this.uploadedFile.set(file.name)
    this.verificationPhase.set('uploading')
    this.uploadProgress.set(25)

    if (!this.demoVerificationMode) return

    this.timers.push(setTimeout(() => this.uploadProgress.set(70), 300))
    this.timers.push(
      setTimeout(() => {
        this.uploadProgress.set(100)
        this.verificationPhase.set('uploaded')
      }, 700)
    )
    this.timers.push(
      setTimeout(() => {
        this.verificationPhase.set('under_review')
        this.activity.update((list) => [
          { label: `Replacement Bank Proof (${file.name}) under review`, date: 'Just now', active: true },
          ...list.map((a) => ({ ...a, active: false })),
        ])
      }, 1400)
    )
    this.timers.push(
      setTimeout(() => {
        this.verificationPhase.set('verified')
        this.rejectedDocs.set([])
        this.verifiedDocs.update((docs) => [
          ...docs,
          {
            name: 'Bank Account Proof',
            description: `Verified (${file.name})`,
            status: 'verified',
          },
        ])
      }, 2400)
    )
    this.timers.push(
      setTimeout(() => {
        this.verificationPhase.set('approved')
        this.stages.set(STAGE_STEPS.map((s) => ({ ...s, done: true, active: false })))
      }, 3100)
    )
    this.timers.push(
      setTimeout(() => {
        this.verificationPhase.set('activated')
        this.portal.activateSellerAccount()
        this.portal.notifications.update((list) => [
          {
            id: `ntf-approved-${Date.now()}`,
            title: 'Your seller account is approved!',
            message:
              'Congratulations! Your ODOP seller account is now active. You can start listing your products and grow your business with ODOP.',
            time: 'Just now',
            read: false,
            category: 'Application',
            route: '/seller/dashboard',
          },
          ...list,
        ])
      }, 3700)
    )
  }

  viewDoc(name: string) {
    this.dialog.set('doc-' + name)
  }

  openAgentDialog() {
    this.dialog.set('agent')
  }

  trackLatest() {
    this.dialog.set('status')
  }
}
