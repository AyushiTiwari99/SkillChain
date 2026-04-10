import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
import { CertificateService } from '../../core/services/certificate.service';
import { Certificate, SkillSuggestion } from '../../core/models/app.models';
import { TopbarComponent } from '../../shared/components/topbar.component';
import * as QRCode from 'qrcode';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-student-dashboard',
  standalone: true,
  imports: [CommonModule, TopbarComponent],
  template: `
    <div class="page-shell page-enter">
      <app-topbar></app-topbar>
      <div class="grid-two">
        <section class="card passport-card">
          <h1 class="passport-title">My Skill Passport</h1>
          <p class="muted">Your verified NFT learning journey on SkillChain.</p>
          <p class="error-text" *ngIf="error">{{ error }}</p>
          <div class="scan-loader" *ngIf="loading">
            <span class="spinner"></span>
            <span>Loading your Skill Passport...</span>
          </div>

          <p class="muted empty-state" *ngIf="!loading && certificates.length === 0">No certificates yet</p>

          <div class="cards-grid" *ngIf="certificates.length > 0">
            <div class="flip-card" *ngFor="let cert of certificates">
              <div class="flip-card-inner">
                <div class="flip-card-front cert-face holo">
                  <h3>{{ cert.studentName }}</h3>
                  <p>Course: {{ cert.courseName }}</p>
                  <p>Grade: {{ cert.grade }}</p>
                  <p>Issued: {{ cert.issuedDate * 1000 | date:'mediumDate' }}</p>
                </div>
                <div class="flip-card-back cert-face proof-face">
                  <h3>Blockchain Proof</h3>
                  <p>Token ID: #{{ cert.tokenId }}</p>
                  <p>Institution: {{ cert.institution }}</p>
                  <p>Proof: SHA-256 anchored metadata</p>
                  <img *ngIf="cert.qrCode" [src]="cert.qrCode" alt="Certificate QR code" class="qr" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <aside class="card ai-panel">
          <h2>AI Skill Suggester</h2>
          <p class="muted">Recommended next skills based on your certificates.</p>
          <button
            class="btn suggest-btn"
            (click)="suggestNextSkills()"
            [disabled]="aiLoading || loading || certificates.length === 0"
          >
            <span class="spinner" *ngIf="aiLoading"></span>
            {{ aiLoading ? 'Generating Suggestions...' : '✨ Suggest Next Skills' }}
          </button>
          <div class="suggestion" *ngFor="let suggestion of skillSuggestions">
            <h4>{{ suggestion.title }}</h4>
            <p>{{ suggestion.reason }}</p>
          </div>
        </aside>
      </div>
    </div>
  `,
  styles: [
    `
      .passport-card {
        background: rgba(16, 22, 38, 0.58);
        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);
      }
      .passport-title {
        background: linear-gradient(120deg, #baa4ff, #7a5cff 45%, #35dfcd);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        font-size: clamp(1.9rem, 3vw, 2.6rem);
        margin-bottom: 0.35rem;
      }
      .holo {
        position: relative;
        overflow: hidden;
      }
      .holo::after {
        content: "";
        position: absolute;
        inset: -120% -10%;
        background: linear-gradient(
          110deg,
          transparent 20%,
          rgba(255, 255, 255, 0.15) 40%,
          rgba(53, 223, 205, 0.2) 50%,
          transparent 70%
        );
        transform: translateX(-120%) rotate(8deg);
        transition: transform 0.8s ease;
      }
      .flip-card:hover .holo::after {
        transform: translateX(120%) rotate(8deg);
      }
      .proof-face {
        border-color: rgba(53, 223, 205, 0.4);
        background: linear-gradient(160deg, rgba(12, 32, 44, 0.95), rgba(17, 21, 40, 0.95));
      }
      .status-pill {
        display: inline-flex;
        align-items: center;
        border-radius: 999px;
        font-size: 0.74rem;
        font-weight: 700;
        padding: 0.2rem 0.55rem;
      }
      .status-pill.valid {
        color: #0f2b22;
        background: linear-gradient(120deg, #52f3bb, #35dfcd);
      }
      .status-pill.invalid {
        color: #ffe8ef;
        background: linear-gradient(120deg, #ff6b8a, #ff849e);
      }
      .ai-panel {
        background: linear-gradient(160deg, rgba(20, 16, 42, 0.93), rgba(8, 37, 46, 0.9));
      }
      .suggest-btn {
        width: 100%;
        margin: 0.45rem 0 0.8rem;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        background: rgba(20, 16, 42, 0.45);
        border: 1px solid rgba(122, 92, 255, 0.45);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        background-image: linear-gradient(120deg, rgba(122, 92, 255, 0.9), rgba(53, 223, 205, 0.55));
        background-size: 170% 170%;
        animation: btnFlow 4s linear infinite;
      }
      .scan-loader {
        display: flex;
        align-items: center;
        gap: 0.6rem;
        margin-top: 0.5rem;
        color: #7ff5e4;
      }
      .empty-state {
        margin-top: 1rem;
        padding: 0.8rem;
        border: 1px dashed rgba(122, 92, 255, 0.4);
        border-radius: 10px;
        background: rgba(13, 18, 30, 0.5);
      }
      .spinner {
        width: 20px;
        height: 20px;
        border-radius: 50%;
        border: 2px solid rgba(53, 223, 205, 0.25);
        border-top-color: #35dfcd;
        animation: spin 0.8s linear infinite;
      }
      .suggestion h4 {
        margin-bottom: 0.3rem;
        color: #cbb9ff;
      }
      @keyframes spin {
        to { transform: rotate(360deg); }
      }
      @keyframes btnFlow {
        0% { background-position: 0% 50%; }
        100% { background-position: 100% 50%; }
      }
    `,
  ],
})
export class StudentDashboardComponent implements OnInit {
  certificates: Certificate[] = [];
  skillSuggestions: { title: string; reason: string }[] = [];
  error = '';
  loading = false;
  aiLoading = false;
  private readonly contractAddress = environment.contractAddress;

  constructor(
    private readonly authService: AuthService,
    private readonly certificateService: CertificateService
  ) {}

  ngOnInit(): void {
    const wallet = this.authService.getWallet();
    if (!wallet) {
      this.error = 'Student wallet not available.';
      return;
    }

    this.loading = true;
    this.certificateService.getStudentCertificates(wallet).subscribe({
      next: async (res) => {
        this.certificates = await Promise.all(
          res.map(async (cert) => ({
            ...cert,
            qrCode: await this.generateQr(cert.tokenId),
          }))
        );
        if (this.certificates.length > 0) {
          this.loadAiSuggestions(this.certificates);
        } else {
          this.skillSuggestions = [];
        }
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.detail ?? 'Unable to load certificates.';
      },
    });
  }

  private loadAiSuggestions(certificates: Certificate[]): void {
    this.aiLoading = true;
    const certificateNames = certificates.map((c) => c.courseName);
    this.certificateService.suggestSkills(certificateNames).subscribe({
      next: (suggestions: SkillSuggestion[]) => {
        console.log('AI suggest-skills response:', suggestions);
        this.skillSuggestions = suggestions.map((s) => ({ title: s.title, reason: s.description }));
        this.aiLoading = false;
      },
      error: () => {
        this.skillSuggestions = this.buildSkillSuggestions(certificates);
        this.aiLoading = false;
      },
    });
  }

  suggestNextSkills(): void {
    if (this.certificates.length === 0 || this.aiLoading) return;
    this.loadAiSuggestions(this.certificates);
  }

  private async generateQr(tokenId: number): Promise<string> {
    const payload = JSON.stringify({ tokenId, contractAddress: this.contractAddress });
    return QRCode.toDataURL(payload);
  }

  private buildSkillSuggestions(certificates: Certificate[]): { title: string; reason: string }[] {
    if (!certificates.length) {
      return [
        { title: 'Start with Web3 Foundations', reason: 'No certificates found yet. Begin with blockchain and wallet basics.' },
      ];
    }

    const hasSmartContract = certificates.some((c) => c.courseName.toLowerCase().includes('solidity'));
    const hasFrontend = certificates.some((c) => c.courseName.toLowerCase().includes('angular'));

    const suggestions = [
      { title: 'Advanced NFT Security', reason: 'Strengthen contract security, audit patterns, and role controls.' },
      { title: 'Decentralized Identity', reason: 'Learn verifiable credentials and DID frameworks for certificates.' },
    ];

    if (!hasSmartContract) {
      suggestions.unshift({ title: 'Solidity for Certificate Logic', reason: 'Add smart-contract depth to your profile.' });
    }
    if (!hasFrontend) {
      suggestions.unshift({ title: 'Angular Web3 Integration', reason: 'Improve DApp UX with wallet-aware frontend design.' });
    }
    return suggestions.slice(0, 4);
  }
}
