import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Certificate } from '../../core/models/app.models';
import { CertificateService } from '../../core/services/certificate.service';

const DEMO_CONTRACT_ADDRESS = '0xYourDeployedSkillChainContractAddress';

@Component({
  selector: 'app-public-verify',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-shell center-layout verify-page page-enter">
      <div class="card verify-card" [class.valid-card]="!!certificate" [class.invalid-card]="!certificate">
        <h1 class="verify-title">SkillChain Verify</h1>
        <p class="muted">Token ID: #{{ tokenId }}</p>

        <div *ngIf="certificate; else notFound">
          <div class="verified-badge" *ngIf="certificate.isValid">
            <span class="badge-icon">✓</span>
            <span>Verified on SkillChain</span>
          </div>

          <div class="status-line valid">
            <span class="icon">✓</span>
            <strong>Certificate Valid</strong>
          </div>

          <div class="certificate-grid">
            <div class="field"><span>Student Name</span><strong>{{ certificate.studentName }}</strong></div>
            <div class="field"><span>Course Name</span><strong>{{ certificate.courseName }}</strong></div>
            <div class="field"><span>Grade</span><strong>{{ certificate.grade }}</strong></div>
            <div class="field"><span>Issued Date</span><strong>{{ certificate.issuedDate * 1000 | date:'mediumDate' }}</strong></div>
            <div class="field field-wide"><span>Institution</span><strong>{{ certificate.institution }}</strong></div>
          </div>

          <div class="proof-box">
            <h3>Blockchain Proof</h3>
            <p><span>Token ID:</span> #{{ certificate.tokenId }}</p>
            <p><span>Contract:</span> {{ contractAddress }}</p>
            <p><span>Network:</span> Polygon Mumbai</p>
          </div>

          <div class="secured-badge">Secured by SkillChain</div>
        </div>

        <ng-template #notFound>
          <div class="status-line invalid">
            <span class="icon">✕</span>
            <strong>{{ error }}</strong>
          </div>
        </ng-template>
      </div>
    </div>
  `,
  styles: [
    `
      .verify-page {
        min-height: 100vh;
        background:
          radial-gradient(circle at 15% 20%, rgba(122, 92, 255, 0.2), transparent 35%),
          radial-gradient(circle at 85% 10%, rgba(53, 223, 205, 0.18), transparent 35%);
      }
      .verify-card {
        width: min(760px, 95vw);
        background: rgba(14, 20, 34, 0.58);
        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);
      }
      .verify-title {
        margin-bottom: 0.2rem;
        font-size: clamp(2rem, 4vw, 2.8rem);
        background: linear-gradient(120deg, #c6b5ff, #7a5cff 40%, #35dfcd);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
      }
      .valid-card {
        border-color: rgba(82, 243, 187, 0.45);
      }
      .invalid-card {
        border-color: rgba(255, 107, 138, 0.45);
      }
      .verified-badge {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        margin: 0.6rem 0 1rem;
        padding: 0.4rem 0.8rem;
        border-radius: 999px;
        background: rgba(82, 243, 187, 0.15);
        color: #7effce;
        border: 1px solid rgba(82, 243, 187, 0.45);
        box-shadow: 0 0 24px rgba(82, 243, 187, 0.25);
      }
      .badge-icon {
        display: inline-grid;
        place-items: center;
        width: 22px;
        height: 22px;
        border-radius: 50%;
        background: rgba(82, 243, 187, 0.2);
      }
      .status-line {
        display: flex;
        align-items: center;
        gap: 0.6rem;
        margin-bottom: 1rem;
      }
      .status-line.valid {
        color: var(--success);
      }
      .status-line.invalid {
        color: var(--danger);
      }
      .icon {
        display: inline-grid;
        place-items: center;
        width: 28px;
        height: 28px;
        border-radius: 50%;
        border: 1px solid currentColor;
      }
      .certificate-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 0.8rem;
      }
      .field {
        position: relative;
        overflow: hidden;
        padding: 0.8rem;
        border-radius: 10px;
        border: 1px solid rgba(122, 92, 255, 0.35);
        background: rgba(8, 12, 20, 0.45);
      }
      .field::after {
        content: "";
        position: absolute;
        inset: -100% -20%;
        background: linear-gradient(110deg, transparent 25%, rgba(255, 255, 255, 0.14), transparent 70%);
        transform: translateX(-100%) rotate(10deg);
        animation: holoShimmer 5s linear infinite;
      }
      .field span {
        display: block;
        margin-bottom: 0.35rem;
        font-size: 0.82rem;
        color: var(--muted);
      }
      .field-wide {
        grid-column: span 2;
      }
      .proof-box {
        margin-top: 0.9rem;
        border: 1px solid rgba(53, 223, 205, 0.35);
        border-radius: 12px;
        background: rgba(4, 25, 33, 0.45);
        padding: 0.85rem;
      }
      .proof-box h3 {
        margin-bottom: 0.5rem;
      }
      .proof-box p {
        margin: 0.3rem 0;
      }
      .proof-box span {
        color: #74c9bf;
      }
      .secured-badge {
        margin-top: 0.9rem;
        display: inline-flex;
        padding: 0.4rem 0.75rem;
        border-radius: 999px;
        color: #98f6e9;
        border: 1px solid rgba(53, 223, 205, 0.45);
        background: rgba(10, 44, 50, 0.42);
      }
      @keyframes holoShimmer {
        0%, 20% { transform: translateX(-100%) rotate(10deg); }
        45% { transform: translateX(120%) rotate(10deg); }
        100% { transform: translateX(120%) rotate(10deg); }
      }
      @media (max-width: 700px) {
        .certificate-grid {
          grid-template-columns: 1fr;
        }
        .field-wide {
          grid-column: span 1;
        }
      }
    `,
  ],
})
export class PublicVerifyComponent implements OnInit {
  tokenId = 0;
  certificate: Certificate | null = null;
  error = '';
  contractAddress = DEMO_CONTRACT_ADDRESS;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly certificateService: CertificateService
  ) {}

  ngOnInit(): void {
    const tokenId = Number(this.route.snapshot.paramMap.get('tokenId') ?? NaN);
    if (!Number.isInteger(tokenId) || tokenId < 1) {
      this.error = 'Certificate not found';
      return;
    }
    this.tokenId = tokenId;

    this.certificateService.verifyCertificatePublic(tokenId).subscribe({
      next: (res) => {
        this.certificate = res;
        this.error = '';
      },
      error: () => {
        this.certificate = null;
        this.error = 'Certificate not found';
      },
    });
  }
}
