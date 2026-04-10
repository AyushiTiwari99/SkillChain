import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CertificateService } from '../../core/services/certificate.service';
import { TopbarComponent } from '../../shared/components/topbar.component';

@Component({
  selector: 'app-institution-dashboard',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TopbarComponent],
  template: `
    <div class="page-shell page-enter">
      <app-topbar></app-topbar>
      <div class="institution-header">
        <h1>Institution Control Center</h1>
        <p>NDIM Delhi - Issue tamper-proof NFT credentials</p>
      </div>
      <div class="card mint-card">
        <p class="muted">Create and mint certificates directly on SkillChain.</p>

        <form [formGroup]="form" (ngSubmit)="issueCertificate()" class="mint-form">
          <label>Student Name</label>
          <input class="glow-input" type="text" formControlName="studentName" />

          <label>Course Name</label>
          <input class="glow-input" type="text" formControlName="courseName" />

          <label>Grade</label>
          <input class="glow-input" type="text" formControlName="grade" />

          <label>Wallet Address</label>
          <input class="glow-input" type="text" formControlName="studentWallet" />

          <button class="btn mint-btn" type="submit" [disabled]="form.invalid || loading">
            {{ loading ? 'Minting NFT...' : 'Mint Certificate' }}
          </button>
        </form>

        <div class="api-loader" *ngIf="loading">
          <span class="spinner"></span>
          <span>Submitting mint transaction...</span>
        </div>

        <div class="mint-success" *ngIf="success">
          <span class="checkmark">✓</span>
          <p class="success-text">{{ success }}</p>
        </div>
        <p class="error-text" *ngIf="error">{{ error }}</p>
      </div>
    </div>
  `,
  styles: [
    `
      .institution-header {
        margin-bottom: 1rem;
        padding: 1rem 1.2rem;
        border-radius: 16px;
        background: linear-gradient(120deg, rgba(122, 92, 255, 0.9), rgba(53, 223, 205, 0.85));
        color: #0d1020;
      }
      .institution-header h1 {
        margin-bottom: 0.2rem;
      }
      .institution-header p {
        margin: 0;
        font-weight: 600;
      }
      .mint-card {
        background: rgba(18, 25, 42, 0.55);
        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);
        border: 1px solid rgba(122, 92, 255, 0.38);
      }
      .mint-form {
        margin-top: 0.6rem;
      }
      .glow-input {
        transition: all 0.25s ease;
      }
      .glow-input:focus {
        border-color: rgba(53, 223, 205, 0.72);
        box-shadow: 0 0 0 3px rgba(53, 223, 205, 0.2), 0 0 18px rgba(122, 92, 255, 0.35);
      }
      .mint-btn {
        margin-top: 0.4rem;
        background-image: linear-gradient(120deg, #7a5cff, #9b6dff, #35dfcd);
        background-size: 180% 180%;
        animation: mintFlow 4s linear infinite;
      }
      .mint-success {
        margin-top: 0.9rem;
        display: flex;
        align-items: center;
        gap: 0.6rem;
        animation: popIn 0.45s ease both;
      }
      .checkmark {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        display: inline-grid;
        place-items: center;
        font-weight: 700;
        color: #0f221d;
        background: linear-gradient(120deg, #52f3bb, #35dfcd);
        box-shadow: 0 0 20px rgba(82, 243, 187, 0.4);
      }
      .api-loader {
        margin-top: 0.8rem;
        display: flex;
        align-items: center;
        gap: 0.55rem;
        color: #7ff5e4;
      }
      .spinner {
        width: 20px;
        height: 20px;
        border-radius: 50%;
        border: 2px solid rgba(53, 223, 205, 0.25);
        border-top-color: #35dfcd;
        animation: spin 0.8s linear infinite;
      }
      @keyframes mintFlow {
        0% { background-position: 0% 50%; }
        100% { background-position: 100% 50%; }
      }
      @keyframes popIn {
        from { opacity: 0; transform: scale(0.9) translateY(8px); }
        to { opacity: 1; transform: scale(1) translateY(0); }
      }
      @keyframes spin {
        to { transform: rotate(360deg); }
      }
    `,
  ],
})
export class InstitutionDashboardComponent {
  loading = false;
  success = '';
  error = '';

  form = this.fb.group({
    studentName: ['', Validators.required],
    courseName: ['', Validators.required],
    grade: ['', Validators.required],
    studentWallet: ['', Validators.required],
  });

  constructor(
    private readonly fb: FormBuilder,
    private readonly certificateService: CertificateService
  ) {}

  issueCertificate(): void {
    if (this.form.invalid) return;
    this.loading = true;
    this.success = '';
    this.error = '';

    this.certificateService.issueCertificate(this.form.getRawValue() as never).subscribe({
      next: (res) => {
        this.loading = false;
        this.success = `${res.message} | Token ID: ${res.tokenId} | Student: ${res.studentName} | Course: ${res.courseName}`;
        this.form.reset();
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.detail ?? 'Certificate mint failed.';
      },
    });
  }
}
