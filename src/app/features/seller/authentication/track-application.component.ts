import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core'
import { ActivatedRoute, RouterLink } from '@angular/router'
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  FileUp,
  Headphones,
  LucideAngularModule,
  RefreshCw,
  Search,
  ShieldCheck,
} from 'lucide-angular'
import { SellerAuthService, type SellerApplicationStatus } from './seller-auth.service'

export type DocVerifyStatus = 'verified' | 'under_review' | 'rejected'

export interface TrackedDocument {
  id: string
  name: string
  status: DocVerifyStatus
  remark?: string
  fileName?: string
}

@Component({
  selector: 'app-track-application',
  standalone: true,
  imports: [RouterLink, LucideAngularModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <main class="track-page">
      <img
        class="track-bg-art"
        src="/images/artisan-temple-sketch.webp"
        alt=""
        aria-hidden="true"
        loading="eager"
      />

      <div class="track-shell">
        <header class="track-header">
          <div class="track-header-top">
            <a routerLink="/" class="track-logo" aria-label="ODOP Odisha">
              <img src="/images/odop-logo.png" alt="ODOP Odisha" />
            </a>
            <div class="track-lang-switch" role="group" aria-label="Language selector">
              <button
                type="button"
                [class.is-active]="auth.language() === 'en'"
                (click)="auth.setLanguage('en')"
              >
                English
              </button>
              <button
                type="button"
                [class.is-active]="auth.language() === 'or'"
                (click)="auth.setLanguage('or')"
              >
                ଓଡ଼ିଆ
              </button>
            </div>
          </div>

          <a routerLink="/become-a-seller" class="track-back">← Back to Become a Seller</a>
          <h1 class="track-title">Track Your Application</h1>
          <p class="track-subtitle">
            Stay informed about your application, check your document verification status and make updates whenever required.
          </p>
        </header>

        @if (!verified()) {
          <section class="track-lookup-card">
            <form class="track-lookup" (submit)="onLookup($event)">
              <div class="track-field">
                <label for="ta-ref">Application Reference Number</label>
                <input
                  id="ta-ref"
                  type="text"
                  [value]="refInput()"
                  (input)="refInput.set($any($event.target).value.toUpperCase())"
                  placeholder="ODOP-360194"
                />
              </div>
              <div class="track-field">
                <label for="ta-mobile">Registered Mobile Number</label>
                <input
                  id="ta-mobile"
                  type="tel"
                  inputmode="numeric"
                  maxlength="10"
                  [value]="mobileInput()"
                  (input)="mobileInput.set($any($event.target).value)"
                  placeholder="10-digit mobile number"
                />
              </div>
              <button type="submit" class="track-btn">
                <lucide-icon [img]="Search" [size]="16" aria-hidden="true" />
                <span>Verify &amp; Track Application</span>
              </button>
            </form>
            @if (lookupError()) {
              <p class="track-error" role="alert">{{ lookupError() }}</p>
            }
          </section>
        } @else {
          <!-- Application Overview Bar -->
          <section class="track-overview">
            <div class="track-overview-item">
              <span class="track-label">Application Reference Number</span>
              <div class="track-ref-row">
                <strong>{{ activeRef() }}</strong>
                <button type="button" class="track-copy-btn" (click)="copyRef()" aria-label="Copy reference number">
                  <lucide-icon [img]="copied() ? Check : Copy" [size]="15" aria-hidden="true" />
                  <span>{{ copied() ? 'Copied' : 'Copy' }}</span>
                </button>
              </div>
            </div>
            <div class="track-overview-item">
              <span class="track-label">Application Status</span>
              <span class="track-badge" [class]="'track-badge--' + status()">{{ statusLabel() }}</span>
            </div>
            <div class="track-overview-item">
              <span class="track-label">Submitted On</span>
              <strong>{{ submittedDate() }}</strong>
            </div>
          </section>

          <!-- Horizontal 5-Stage Progress Tracker -->
          <section class="track-journey" aria-label="Application progress">
            @for (stage of journeyStages(); track stage.title) {
              <div class="journey-step" [class]="'is-' + stage.state">
                <div class="journey-dot">
                  @if (stage.state === 'done') {
                    <lucide-icon [img]="CheckCircle2" [size]="18" aria-hidden="true" />
                  } @else if (stage.state === 'current') {
                    <lucide-icon [img]="Clock" [size]="18" aria-hidden="true" />
                  } @else {
                    <lucide-icon [img]="ShieldCheck" [size]="16" aria-hidden="true" />
                  }
                </div>
                <span class="journey-label">{{ stage.title }}</span>
              </div>
            }
          </section>

          <!-- Main Two-Column Workspace (65% / 35%) -->
          <div class="track-workspace">
            <div class="track-left">
              @if (rejectedDocs().length > 0) {
                <section class="track-card track-card--attention">
                  <h2 class="track-card-title track-card-title--red">Documents Requiring Attention</h2>
                  <p class="track-card-desc">
                    The following document needs to be re-uploaded for further processing.
                  </p>

                  @for (doc of rejectedDocs(); track doc.id) {
                    <div class="doc-attention-row">
                      <div class="doc-attention-info">
                        <div class="doc-attention-head">
                          <strong>{{ doc.name }}</strong>
                          <span class="doc-pill doc-pill--rejected">Rejected</span>
                        </div>
                        <p class="doc-remark">{{ doc.remark }}</p>
                      </div>
                      <button
                        type="button"
                        class="doc-reupload-btn"
                        (click)="reuploadDocId.set(reuploadDocId() === doc.id ? null : doc.id)"
                      >
                        <lucide-icon [img]="FileUp" [size]="15" aria-hidden="true" />
                        <span>Re-upload</span>
                      </button>
                    </div>

                    @if (reuploadDocId() === doc.id) {
                      <div class="doc-upload-panel">
                        <p class="doc-upload-hint">Accepted: PDF, JPG or PNG (Max 5 MB)</p>
                        <div class="doc-upload-controls">
                          <label class="doc-browse-btn">
                            <span>Browse File</span>
                            <input type="file" accept=".pdf,image/*" (change)="onReuploadSelect(doc.id, $event)" hidden />
                          </label>
                          @if (pendingReuploadFile()) {
                            <span class="doc-selected-name">{{ pendingReuploadFile() }}</span>
                            <button type="button" class="track-btn track-btn--sm" (click)="submitReupload(doc.id)">
                              Submit Updated Document
                            </button>
                          }
                        </div>
                      </div>
                    }
                  }
                </section>
              }

              <section class="track-card">
                <h2 class="track-card-title track-card-title--green">Verified Documents</h2>
                <p class="track-card-desc">{{ docSummary() }}</p>

                <div class="doc-table">
                  @for (doc of documents(); track doc.id) {
                    <div class="doc-row">
                      <div class="doc-name">
                        <strong>{{ doc.name }}</strong>
                        @if (doc.fileName) {
                          <span class="doc-file">{{ doc.fileName }}</span>
                        }
                      </div>
                      <span class="doc-pill" [class]="'doc-pill--' + doc.status">
                        {{ docStatusLabel(doc.status) }}
                      </span>
                      <div class="doc-action">
                        @if (doc.status === 'rejected') {
                          <button type="button" class="doc-link-btn" (click)="reuploadDocId.set(doc.id)">
                            Re-upload
                          </button>
                        } @else {
                          <span class="doc-action-muted">—</span>
                        }
                      </div>
                    </div>
                  }
                </div>
              </section>
            </div>

            <aside class="track-right">
              <section class="track-card">
                <h2 class="track-card-title">Applicant Details</h2>
                <dl class="applicant-dl">
                  <div><dt>Applicant Name</dt><dd>{{ applicantName() }}</dd></div>
                  <div><dt>Category</dt><dd>{{ applicantCategory() }}</dd></div>
                  <div><dt>District</dt><dd>Odisha</dd></div>
                  <div><dt>Applied On</dt><dd>{{ submittedDate() }}</dd></div>
                </dl>
              </section>

              <section class="track-card">
                <h2 class="track-card-title">Application Activity</h2>
                <ul class="activity-list">
                  @for (item of activities(); track item.title) {
                    <li>
                      <strong>{{ item.title }}</strong>
                      <span>{{ item.time }}</span>
                    </li>
                  }
                </ul>
              </section>

              <section class="track-card track-card--agent">
                <div class="agent-head">
                  <lucide-icon [img]="Headphones" [size]="20" aria-hidden="true" />
                  <h2 class="track-card-title" style="margin: 0;">Our Agent Will Help</h2>
                </div>
                <p class="track-card-desc" style="margin-top: 8px;">
                  Facing an issue or unsure which document to upload? Our Agent will guide you through the process and help you understand what is required.
                </p>
                <button type="button" class="track-btn track-btn--full" (click)="agentOpen.set(!agentOpen())">
                  <span>Talk to Our Agent</span>
                  <lucide-icon [img]="ArrowRight" [size]="16" aria-hidden="true" />
                </button>
                @if (agentOpen()) {
                  <p class="agent-note">
                    ODOP Seller Support is available Monday–Saturday (10:00 AM – 6:00 PM) at <strong>support&#64;odopodisha.in</strong>.
                  </p>
                }
              </section>
              <section class="track-card">
                <h2 class="track-card-title">Need Further Support?</h2>
                <p class="track-card-desc" style="margin-bottom: 10px;">Reach out to our seller support team.</p>
                <p style="font-size: 13px; margin: 0;">support&#64;odopodisha.in</p>
              </section>
            </aside>
          </div>

          <footer class="track-footer track-footer--center">
            <button type="button" class="track-btn track-btn--pill" (click)="refreshStatus()">
              <span>Track Latest Status</span>
              <lucide-icon [img]="ArrowRight" [size]="16" aria-hidden="true" />
            </button>
            <a routerLink="/" class="track-btn-outline track-btn-outline--pill">Return to Homepage</a>
          </footer>
        }
      </div>
    </main>
  `,
  styles: [
    `
      .track-page {
        position: relative;
        min-height: 100dvh;
        background: #f8f2e8;
        padding: 28px 24px 80px;
        color: #261815;
        overflow: hidden;
      }
      .track-page::after {
        content: '';
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        height: 36px;
        background-image: url('/images/seller-advantage/bottom-heritage-border.svg');
        background-repeat: repeat-x;
        background-position: bottom center;
        opacity: 0.45;
        pointer-events: none;
      }
      .track-bg-art {
        position: absolute;
        top: 0;
        right: 0;
        width: min(420px, 40vw);
        opacity: 0.12;
        pointer-events: none;
      }
      .track-shell {
        position: relative;
        z-index: 1;
        max-width: 1280px;
        margin: 0 auto;
      }
      .track-header-top {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 16px;
      }
      .track-logo img {
        height: 44px;
        width: auto;
      }
      .track-lang-switch {
        display: inline-flex;
        background: #f4eee4;
        border: 1px solid #ddd0bc;
        border-radius: 8px;
        padding: 3px;
      }
      .track-lang-switch button {
        border: 0;
        background: transparent;
        padding: 6px 12px;
        border-radius: 6px;
        font-size: 13px;
        font-weight: 600;
        color: #6b4f45;
        cursor: pointer;
      }
      .track-lang-switch button.is-active {
        background: #581519;
        color: #fff;
      }
      .track-back {
        display: inline-block;
        color: #581519;
        font-weight: 600;
        font-size: 14px;
        text-decoration: none;
        margin-bottom: 10px;
      }
      .track-title {
        font-size: clamp(28px, 3vw, 38px);
        color: #581519;
        margin: 0 0 8px;
      }
      .track-subtitle {
        color: #6b4f45;
        margin: 0 0 24px;
        max-width: 640px;
      }
      .track-lookup-card,
      .track-card,
      .track-overview,
      .track-journey {
        background: #fffcf7;
        border: 1px solid #ddd0bc;
        border-radius: 14px;
        padding: 20px 24px;
      }
      .track-lookup {
        display: grid;
        grid-template-columns: 1fr 1fr auto;
        gap: 16px;
        align-items: end;
      }
      .track-field {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .track-field label {
        font-size: 13px;
        font-weight: 600;
      }
      .track-field input {
        height: 52px;
        padding: 0 16px;
        border-radius: 10px;
        border: 1px solid #ddd0bc;
        background: #fff;
        font-size: 15px;
      }
      .track-btn {
        height: 52px;
        padding: 0 20px;
        border-radius: 10px;
        border: 0;
        background: #581519;
        color: #fff;
        font-weight: 600;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        cursor: pointer;
      }
      .track-btn--sm {
        height: 40px;
        padding: 0 14px;
        font-size: 13px;
      }
      .track-btn--full {
        width: 100%;
        margin-top: 12px;
      }
      .track-error {
        color: #b42318;
        font-size: 14px;
        margin: 12px 0 0;
      }
      .track-overview {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: center;
        gap: 16px;
        margin-bottom: 20px;
      }
      .track-overview-item {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .track-label {
        font-size: 12px;
        color: #6b4f45;
      }
      .track-ref-row {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .track-copy-btn {
        border: 1px solid #ddd0bc;
        background: #fff;
        border-radius: 6px;
        padding: 4px 8px;
        font-size: 12px;
        display: inline-flex;
        align-items: center;
        gap: 4px;
        cursor: pointer;
      }
      .track-badge {
        display: inline-block;
        padding: 5px 12px;
        border-radius: 999px;
        font-size: 13px;
        font-weight: 600;
        background: #fef3c7;
        color: #a15c07;
      }
      .track-badge--approved,
      .track-badge--activated {
        background: #e4f1e6;
        color: #23633a;
      }
      .track-badge--action_required {
        background: #fee2e2;
        color: #b42318;
      }
      .track-journey {
        position: relative;
        display: grid;
        grid-template-columns: repeat(5, minmax(0, 1fr));
        gap: 12px;
        margin-bottom: 24px;
      }
      .track-journey::before {
        content: '';
        position: absolute;
        top: 38px;
        left: 10%;
        right: 10%;
        height: 2px;
        background: #e5d2c1;
        z-index: 0;
      }
      .journey-dot {
        position: relative;
        z-index: 1;
      }
      .journey-step {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: 8px;
      }
      .journey-dot {
        width: 36px;
        height: 36px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        background: #f3ece1;
        color: #6b4f45;
      }
      .journey-step.is-done .journey-dot {
        background: #e4f1e6;
        color: #23633a;
      }
      .journey-step.is-current .journey-dot {
        background: #581519;
        color: #fff;
      }
      .journey-label {
        font-size: 13px;
        font-weight: 600;
      }
      .track-workspace {
        display: grid;
        grid-template-columns: minmax(0, 65fr) minmax(0, 35fr);
        gap: 28px;
        align-items: start;
      }
      .track-left,
      .track-right {
        display: flex;
        flex-direction: column;
        gap: 20px;
      }
      .track-card--attention {
        border-color: #f3c6c3;
      }
      .track-card-title {
        font-size: 18px;
        margin: 0 0 6px;
        color: #1e1210;
      }
      .track-card-desc {
        font-size: 14px;
        color: #6b4f45;
        margin: 0 0 16px;
      }
      .doc-attention-row {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 16px;
        padding: 12px 0;
        border-top: 1px solid #efe5d8;
      }
      .doc-attention-head {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-bottom: 4px;
      }
      .doc-remark {
        margin: 0;
        font-size: 13px;
        color: #b42318;
      }
      .doc-reupload-btn {
        border: 1px solid #581519;
        background: #fff;
        color: #581519;
        border-radius: 8px;
        padding: 8px 14px;
        font-size: 13px;
        font-weight: 600;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        cursor: pointer;
        flex-shrink: 0;
      }
      .doc-upload-panel {
        background: #faf8f1;
        border: 1px dashed #b88a50;
        border-radius: 10px;
        padding: 12px 16px;
        margin-bottom: 12px;
      }
      .doc-upload-hint {
        margin: 0 0 8px;
        font-size: 12px;
        color: #6b4f45;
      }
      .doc-upload-controls {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 10px;
      }
      .doc-browse-btn {
        border: 1px solid #ddd0bc;
        background: #fff;
        padding: 7px 14px;
        border-radius: 8px;
        font-size: 13px;
        font-weight: 600;
        cursor: pointer;
      }
      .doc-selected-name {
        font-size: 13px;
        color: #23633a;
      }
      .doc-table {
        display: flex;
        flex-direction: column;
      }
      .doc-row {
        display: grid;
        grid-template-columns: 1fr auto auto;
        align-items: center;
        gap: 12px;
        padding: 12px 0;
        border-top: 1px solid #efe5d8;
      }
      .doc-name {
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .doc-file {
        font-size: 12px;
        color: #6b4f45;
      }
      .doc-pill {
        padding: 4px 10px;
        border-radius: 999px;
        font-size: 12px;
        font-weight: 600;
      }
      .doc-pill--verified {
        background: #e4f1e6;
        color: #23633a;
      }
      .doc-pill--under_review {
        background: #fef3c7;
        color: #a15c07;
      }
      .doc-pill--rejected {
        background: #fee2e2;
        color: #b42318;
      }
      .doc-link-btn {
        border: 0;
        background: transparent;
        color: #581519;
        font-weight: 600;
        font-size: 13px;
        cursor: pointer;
        text-decoration: underline;
      }
      .doc-action-muted {
        color: #6b4f45;
        font-size: 13px;
      }
      .applicant-dl {
        margin: 0;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .applicant-dl div {
        display: flex;
        justify-content: space-between;
        font-size: 14px;
      }
      .applicant-dl dt {
        color: #6b4f45;
      }
      .applicant-dl dd {
        margin: 0;
        font-weight: 600;
      }
      .activity-list {
        list-style: none;
        padding: 0;
        margin: 0;
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .activity-list li {
        display: flex;
        flex-direction: column;
        gap: 2px;
        font-size: 13px;
      }
      .activity-list span {
        font-size: 12px;
        color: #6b4f45;
      }
      .track-card--agent {
        background: #fbeae2;
        border-color: #ecc9ba;
      }
      .agent-head {
        display: flex;
        align-items: center;
        gap: 8px;
        color: #581519;
      }
      .agent-note {
        margin: 12px 0 0;
        font-size: 13px;
        color: #6b4f45;
      }
      .track-footer {
        margin-top: 28px;
        display: flex;
        align-items: center;
        gap: 16px;
      }
      .track-btn-outline {
        height: 44px;
        padding: 0 18px;
        border-radius: 10px;
        border: 1px solid #ddd0bc;
        background: #fff;
        color: #1e1210;
        font-weight: 600;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;
      }
      .track-link-home {
        color: #581519;
        font-weight: 600;
        text-decoration: none;
        font-size: 14px;
      }
      .track-card-title--red {
        border-left: 3px solid #c92318;
        padding-left: 10px;
      }
      .track-card-title--green {
        border-left: 3px solid #567a42;
        padding-left: 10px;
      }
      .track-footer--center {
        justify-content: center;
        gap: 24px;
        margin-top: 32px;
      }
      .track-btn--pill,
      .track-btn-outline--pill {
        border-radius: 999px;
        height: 50px;
        padding: 0 28px;
        text-decoration: none;
      }
      @media (max-width: 900px) {
        .track-lookup,
        .track-workspace,
        .track-journey {
          grid-template-columns: 1fr;
        }
      }
    `,
  ],
})
export class TrackApplicationComponent {
  private readonly route = inject(ActivatedRoute)
  readonly auth = inject(SellerAuthService)

  readonly Search = Search
  readonly Check = Check
  readonly Copy = Copy
  readonly CheckCircle2 = CheckCircle2
  readonly Clock = Clock
  readonly ShieldCheck = ShieldCheck
  readonly FileUp = FileUp
  readonly Headphones = Headphones
  readonly ArrowRight = ArrowRight
  readonly RefreshCw = RefreshCw

  private readonly existingApp = this.auth.sellerApplication()

  readonly refInput = signal(
    this.route.snapshot.queryParamMap.get('ref') ?? this.existingApp?.referenceId ?? ''
  )
  readonly mobileInput = signal(this.existingApp?.mobile ?? '')
  readonly activeRef = signal(this.existingApp?.referenceId ?? this.refInput())
  readonly applicantName = signal(this.existingApp?.applicantName ?? 'Applicant')
  readonly applicantCategory = signal(this.existingApp?.category ?? 'Artisan')
  readonly submittedDate = signal('Today')
  readonly lookupError = signal<string | null>(null)
  readonly verified = signal(this.existingApp !== null)
  readonly status = signal<SellerApplicationStatus>(this.existingApp?.status ?? 'pending_review')
  readonly copied = signal(false)
  readonly agentOpen = signal(false)
  readonly reuploadDocId = signal<string | null>(null)
  readonly pendingReuploadFile = signal<string | null>(null)

  readonly documents = signal<TrackedDocument[]>([
    { id: 'identity', name: 'Identity Proof', status: 'verified' },
    { id: 'address', name: 'Address Proof', status: 'verified' },
    { id: 'craft', name: 'Artisan / Weaver Certificate', status: 'verified' },
    { id: 'business', name: 'Business Proof', status: 'under_review' },
  ])

  readonly rejectedDocs = computed(() => this.documents().filter((d) => d.status === 'rejected'))

  readonly docSummary = computed(() => {
    const docs = this.documents()
    const v = docs.filter((d) => d.status === 'verified').length
    const u = docs.filter((d) => d.status === 'under_review').length
    const r = docs.filter((d) => d.status === 'rejected').length
    return `${v} Verified · ${u} Under Review${r > 0 ? ` · ${r} Requires Attention` : ''}`
  })

  readonly activities = signal([
    { title: 'Application submitted', time: 'Just now' },
    { title: 'Document verification queued', time: 'Pending' },
  ])

  readonly statusLabel = computed(() => {
    switch (this.status()) {
      case 'pending_review':
        return 'Pending Review'
      case 'under_review':
        return 'Under Review'
      case 'action_required':
        return 'Action Required'
      case 'approved':
        return 'Application Approved'
      case 'activated':
        return 'Account Activated'
      case 'rejected':
        return 'Rejected'
      default:
        return 'Pending Review'
    }
  })

  readonly journeyStages = computed(() => {
    const s = this.status()
    const done = (cond: boolean) => (cond ? 'done' : 'upcoming')
    return [
      { title: 'Application Submitted', state: 'done' },
      { title: 'Document Verification', state: s === 'pending_review' ? 'current' : 'done' },
      {
        title: 'Departmental Review',
        state: s === 'under_review' || s === 'action_required' ? 'current' : done(s === 'approved' || s === 'activated'),
      },
      { title: 'Application Approval', state: s === 'approved' ? 'current' : done(s === 'activated') },
      { title: 'Account Activation', state: s === 'activated' ? 'done' : 'upcoming' },
    ]
  })

  docStatusLabel(s: DocVerifyStatus): string {
    if (s === 'verified') return 'Verified'
    if (s === 'under_review') return 'Under Review'
    return 'Rejected'
  }

  onLookup(event: Event): void {
    event.preventDefault()
    const ref = this.refInput().trim()
    const mobile = this.mobileInput().replace(/\D/g, '')
    if (!ref) {
      this.lookupError.set('Please enter your Application Reference Number.')
      return
    }
    if (!/^[6-9]\d{9}$/.test(mobile)) {
      this.lookupError.set('Please enter your valid 10-digit registered mobile number.')
      return
    }
    this.lookupError.set(null)
    this.activeRef.set(ref)
    this.verified.set(true)
  }

  copyRef(): void {
    navigator.clipboard?.writeText(this.activeRef())
    this.copied.set(true)
    setTimeout(() => this.copied.set(false), 1800)
  }

  onReuploadSelect(docId: string, event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0]
    if (file) {
      this.pendingReuploadFile.set(file.name)
      this.reuploadDocId.set(docId)
    }
  }

  submitReupload(docId: string): void {
    const fileName = this.pendingReuploadFile()
    if (!fileName) return
    this.documents.update((list) =>
      list.map((d) => (d.id === docId ? { ...d, status: 'under_review' as const, fileName, remark: undefined } : d))
    )
    this.activities.update((list) => [{ title: 'Updated document submitted', time: 'Just now' }, ...list])
    this.reuploadDocId.set(null)
    this.pendingReuploadFile.set(null)
  }

  refreshStatus(): void {
    // Ready for backend status polling
  }
}
