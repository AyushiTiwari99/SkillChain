import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
import { Web3Service } from '../../core/services/web3.service';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="topbar">
      <div class="brand">
        <h2 class="logo-text">SkillChain</h2>
        <p>NFT Certificate Platform</p>
      </div>
      <div class="actions">
        <button class="btn btn-secondary" (click)="connectWallet()">Connect MetaMask</button>
        <span class="wallet-pill" *ngIf="walletAddress">{{ shortWallet(walletAddress) }}</span>
        <span class="role-pill">{{ role }}</span>
        <button class="btn logout-btn" (click)="logout()">Logout</button>
      </div>
    </header>
  `,
  styles: [
    `
      .topbar {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 1rem;
        margin-bottom: 1.5rem;
        padding: 1rem 1.2rem;
        border: 1px solid rgba(122, 92, 255, 0.38);
        border-radius: 14px;
        background: rgba(16, 22, 38, 0.5);
        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);
      }
      .logo-text {
        background: linear-gradient(120deg, #c6b5ff, #7a5cff 45%, #35dfcd);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
      }
      .brand h2 {
        margin: 0;
      }
      .brand p {
        margin: 0.2rem 0 0;
        color: #8e9ba9;
        font-size: 0.9rem;
      }
      .actions {
        display: flex;
        align-items: center;
        gap: 0.6rem;
      }
      .wallet-pill,
      .role-pill {
        padding: 0.35rem 0.7rem;
        border-radius: 999px;
        font-size: 0.78rem;
        font-weight: 600;
      }
      .wallet-pill {
        color: #6df5e4;
        border: 1px solid rgba(53, 223, 205, 0.45);
        background: rgba(10, 44, 50, 0.48);
      }
      .role-pill {
        color: #d8cbff;
        text-transform: capitalize;
        border: 1px solid rgba(122, 92, 255, 0.45);
        background: rgba(40, 27, 75, 0.5);
      }
      .logout-btn {
        transition: transform 0.2s ease, box-shadow 0.2s ease;
      }
      .logout-btn:hover {
        transform: translateY(-1px);
        box-shadow: 0 0 18px rgba(122, 92, 255, 0.45);
      }
      @media (max-width: 820px) {
        .topbar {
          flex-direction: column;
          align-items: flex-start;
        }
        .actions {
          width: 100%;
          flex-wrap: wrap;
        }
      }
    `,
  ],
})
export class TopbarComponent {
  walletAddress = this.web3Service.getConnectedWallet() ?? '';
  role = this.authService.getRole() ?? 'guest';

  constructor(
    private readonly authService: AuthService,
    private readonly web3Service: Web3Service
  ) {}

  async connectWallet(): Promise<void> {
    try {
      this.walletAddress = await this.web3Service.connectWallet();
    } catch (error) {
      alert((error as Error).message);
    }
  }

  logout(): void {
    this.authService.logout();
  }

  shortWallet(address: string): string {
    if (address.length < 12) return address;
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  }
}
