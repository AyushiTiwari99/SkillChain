import { Injectable } from '@angular/core';
import { BrowserProvider } from 'ethers';
import { environment } from '../../../environments/environment';

declare global {
  interface Window {
    ethereum?: unknown;
  }
}

@Injectable({ providedIn: 'root' })
export class Web3Service {
  private provider: BrowserProvider | null = null;
  private connectedWallet: string | null = null;
  readonly thirdwebClientId = environment.thirdwebClientId;

  async connectWallet(): Promise<string> {
    if (!window.ethereum) {
      throw new Error('MetaMask not found. Please install MetaMask.');
    }
    this.provider = new BrowserProvider(window.ethereum as never);
    const signer = await this.provider.getSigner();
    this.connectedWallet = await signer.getAddress();
    return this.connectedWallet;
  }

  getConnectedWallet(): string | null {
    return this.connectedWallet;
  }
}
