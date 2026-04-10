import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CertificateService } from '../../core/services/certificate.service';
import { Certificate } from '../../core/models/app.models';
import { TopbarComponent } from '../../shared/components/topbar.component';

@Component({
  selector: 'app-employer-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TopbarComponent],
  template: `
    <div class="page-shell page-enter">
      <app-topbar></app-topbar>
      <div class="card employer-card">
        <h1>Employer Verification</h1>
        <p class="muted">Verify candidate certificates by token ID.</p>

        <form [formGroup]="form" (ngSubmit)="verify()" class="verify-form">
          <label>Token ID</label>
          <input class="token-input" type="number" formControlName="tokenId" min="1" placeholder="Enter token ID" />
          <button class="btn verify-btn" type="submit" [disabled]="form.invalid || loading">
            {{ loading ? 'Verifying...' : 'Verify Certificate' }}
          </button>
        </form>

        <div class="scan-loader" *ngIf="loading">
          <div class="spinner"></div>
          <span>Scanning blockchain proof...</span>
        </div>

        <p class="error-text" *ngIf="error">{{ error }}</p>

        <div *ngIf="certificate" class="result-box cert-result">
          <div class="verify-badge" [class.valid]="certificate.isValid" [class.invalid]="!certificate.isValid">
            <span class="badge-check">{{ certificate.isValid ? '✓' : '✕' }}</span>
            <strong>{{ certificate.isValid ? 'VERIFIED' : 'INVALID' }}</strong>
          </div>

          <div class="details-grid">
            <div class="detail-item"><span>Student</span><strong>{{ certificate.studentName }}</strong></div>
            <div class="detail-item"><span>Course</span><strong>{{ certificate.courseName }}</strong></div>
            <div class="detail-item"><span>Grade</span><strong>{{ certificate.grade }}</strong></div>
            <div class="detail-item"><span>Token ID</span><strong>#{{ certificate.tokenId }}</strong></div>
            <div class="detail-item detail-wide"><span>Institution</span><strong>{{ certificate.institution }}</strong></div>
          </div>
        </div>

        <div *ngIf="!loading && !certificate && error" class="result-box cert-result">
          <div class="verify-badge invalid">
            <span class="badge-check">✕</span>
            <strong>INVALID</strong>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .employer-card {
        background: rgba(17, 23, 40, 0.58);
        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);
      }
      .verify-form {
        margin-top: 0.7rem;
      }
      .token-input {
        padding: 0.9rem 1rem;
        font-size: 1.1rem;
        border: 1px solid rgba(53, 223, 205, 0.35);
        box-shadow: inset 0 0 0 1px rgba(122, 92, 255, 0.22);
      }
      .token-input:focus {
        box-shadow: 0 0 0 3px rgba(53, 223, 205, 0.24), 0 0 24px rgba(122, 92, 255, 0.3);
      }
      .verify-btn {
        background-image: linear-gradient(120deg, #7a5cff, #9c6dff, #35dfcd);
        background-size: 180% 180%;
        animation: btnFlow 4s linear infinite;
      }
      .scan-loader {
        display: flex;
        align-items: center;
        gap: 0.6rem;
        margin-top: 0.8rem;
        color: #7ff5e4;
      }
      .spinner {
        width: 24px;
        height: 24px;
        border-radius: 50%;
        border: 2px solid rgba(53, 223, 205, 0.25);
        border-top-color: #35dfcd;
        animation: spin 0.8s linear infinite;
      }
      .verify-badge {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        border-radius: 999px;
        padding: 0.45rem 0.9rem;
        margin-bottom: 0.9rem;
      }
      .verify-badge.valid {
        color: #7ef9cf;
        background: rgba(82, 243, 187, 0.15);
        border: 1px solid rgba(82, 243, 187, 0.45);
        box-shadow: 0 0 28px rgba(82, 243, 187, 0.2);
      }
      .verify-badge.invalid {
        color: #ffb7c6;
        background: rgba(255, 107, 138, 0.15);
        border: 1px solid rgba(255, 107, 138, 0.45);
        box-shadow: 0 0 24px rgba(255, 107, 138, 0.16);
      }
      .badge-check {
        width: 22px;
        height: 22px;
        border-radius: 50%;
        display: inline-grid;
        place-items: center;
        border: 1px solid currentColor;
      }
      .details-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 0.75rem;
      }
      .detail-item {
        border: 1px solid rgba(53, 223, 205, 0.25);
        border-radius: 10px;
        padding: 0.75rem;
        background: rgba(8, 19, 29, 0.46);
      }
      .detail-item span {
        display: block;
        color: #7eb8b0;
        font-size: 0.8rem;
        margin-bottom: 0.3rem;
      }
      .detail-wide {
        grid-column: span 2;
      }
      @keyframes spin {
        to { transform: rotate(360deg); }
      }
      @keyframes btnFlow {
        0% { background-position: 0% 50%; }
        100% { background-position: 100% 50%; }
      }
      @media (max-width: 760px) {
        .details-grid {
          grid-template-columns: 1fr;
        }
        .detail-wide {
          grid-column: span 1;
        }
      }
    `,
  ],
})
export class EmployerPageComponent {
  loading = false;
  error = '';
  certificate: Certificate | null = null;

  form = this.fb.group({
    tokenId: [null as number | null, [Validators.required, Validators.min(1)]],
  });

  constructor(
    private readonly fb: FormBuilder,
    private readonly certificateService: CertificateService
  ) {}

  verify(): void {
    const tokenId = this.form.getRawValue().tokenId;
    if (!tokenId) return;

    this.loading = true;
    this.error = '';
    this.certificate = null;

    this.certificateService.verifyCertificatePublic(tokenId).subscribe({
      next: (res) => {
        this.loading = false;
        this.certificate = res;
      },
      error: () => {
        this.loading = false;
        this.error = 'Certificate not found.';
      },
    });
  }
}
