import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-welcome',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="welcome-container">
      <!-- Blockchain nodes background -->
      <div class="nodes-background">
        <div class="node" *ngFor="let node of blockchainNodes" [style.left.%]="node.x" [style.top.%]="node.y" [style.animation-delay.s]="node.delay"></div>
      </div>

      <!-- Floating NFT cards -->
      <div class="nft-cards-layer">
        <div class="nft-card" *ngFor="let card of nftCards" [style.left.%]="card.x" [style.top.%]="card.y" [style.animation-delay.s]="card.delay">
          <div class="card-inner">
            <div class="card-shine"></div>
          </div>
        </div>
      </div>

      <!-- Particle effects -->
      <div class="particles">
        <div class="particle" *ngFor="let i of particleArray" [style.left.%]="Math.random() * 100" [style.animation-delay.s]="Math.random() * 3"></div>
      </div>

      <!-- Main content -->
      <div class="welcome-content">
        <div class="text-container">
          <h1 class="welcome-title gradient-text">
            <span class="title-word" *ngFor="let char of titleChars; let i = index" [style.animation-delay.ms]="i * 35">{{ char }}</span>
          </h1>
          <p class="welcome-subtitle">The Future of Verified Credentials</p>
          <p class="welcome-subtext">Tamper-proof NFT certificates on blockchain</p>
        </div>

        <button class="enter-button rainbow-glow" (click)="handleEnter()">
          <span class="button-text">Enter SkillChain</span>
          <span class="button-shine"></span>
        </button>
      </div>

      <!-- Auto-redirect timer display (optional) -->
      <div class="redirect-info" *ngIf="showRedirectInfo">
        Auto-redirecting in {{ redirectCounter }} seconds...
      </div>
    </div>
  `,
  styles: [
    `
      .welcome-container {
        position: relative;
        min-height: 100vh;
        width: 100%;
        overflow: hidden;
        background: linear-gradient(135deg, #0A0A1A 0%, #1a0f2e 50%, #0A0A1A 100%);
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .nodes-background {
        position: absolute;
        inset: 0;
        pointer-events: none;
        z-index: 1;
      }

      .node {
        position: absolute;
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: radial-gradient(circle at 30% 30%, #A78BFA, #8B5CF6);
        box-shadow: 0 0 20px rgba(139, 92, 246, 0.8);
        animation: floatNode 6s ease-in-out infinite;
        opacity: 0.6;
      }

      .nft-cards-layer {
        position: absolute;
        inset: 0;
        pointer-events: none;
        z-index: 2;
      }

      .nft-card {
        position: absolute;
        width: 120px;
        height: 160px;
        border-radius: 16px;
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        animation: floatCard 8s ease-in-out infinite;
        overflow: hidden;
        border: 2px solid;
      }

      .nft-card:nth-child(1) {
        background: linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(139, 92, 246, 0.1));
        border-color: rgba(139, 92, 246, 0.4);
        box-shadow: 0 0 20px rgba(139, 92, 246, 0.3);
      }

      .nft-card:nth-child(2) {
        background: linear-gradient(135deg, rgba(236, 72, 153, 0.2), rgba(236, 72, 153, 0.1));
        border-color: rgba(236, 72, 153, 0.4);
        box-shadow: 0 0 20px rgba(236, 72, 153, 0.3);
      }

      .nft-card:nth-child(3) {
        background: linear-gradient(135deg, rgba(6, 182, 212, 0.2), rgba(6, 182, 212, 0.1));
        border-color: rgba(6, 182, 212, 0.4);
        box-shadow: 0 0 20px rgba(6, 182, 212, 0.3);
      }

      .nft-card:nth-child(4) {
        background: linear-gradient(135deg, rgba(249, 115, 22, 0.2), rgba(249, 115, 22, 0.1));
        border-color: rgba(249, 115, 22, 0.4);
        box-shadow: 0 0 20px rgba(249, 115, 22, 0.3);
      }

      .nft-card:nth-child(5) {
        background: linear-gradient(135deg, rgba(16, 185, 129, 0.2), rgba(16, 185, 129, 0.1));
        border-color: rgba(16, 185, 129, 0.4);
        box-shadow: 0 0 20px rgba(16, 185, 129, 0.3);
      }

      .nft-card:nth-child(6) {
        background: linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(59, 130, 246, 0.1));
        border-color: rgba(59, 130, 246, 0.4);
        box-shadow: 0 0 20px rgba(59, 130, 246, 0.3);
      }

      .card-inner {
        position: relative;
        width: 100%;
        height: 100%;
        background: transparent;
      }

      .card-shine {
        position: absolute;
        top: -50%;
        left: -50%;
        width: 100%;
        height: 100%;
        background: linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.15), transparent);
        animation: shimmer 3s infinite;
      }

      .particles {
        position: absolute;
        inset: 0;
        pointer-events: none;
        z-index: 1;
      }

      .particle {
        position: absolute;
        width: 4px;
        height: 4px;
        border-radius: 50%;
        background: linear-gradient(135deg, #8B5CF6, #EC4899, #06B6D4, #F97316);
        animation: particle-float 8s infinite;
        opacity: 0.6;
      }

      .welcome-content {
        position: relative;
        z-index: 5;
        text-align: center;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 2rem;
        animation: fadeIn 0.8s ease-out;
      }

      .text-container {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1rem;
      }

      .welcome-title {
        margin: 0;
        font-size: clamp(2.5rem, 8vw, 4.5rem);
        font-weight: 800;
        letter-spacing: -0.02em;
        line-height: 1.1;
        background: linear-gradient(120deg, #8B5CF6, #EC4899 30%, #06B6D4 70%, #F97316);
        background-size: 200% 200%;
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        animation: gradientShift 6s ease infinite;
      }

      .title-word {
        display: inline-block;
        animation: typewriter 0.5s ease-out forwards;
        opacity: 0;
      }

      .welcome-subtitle {
        margin: 0;
        font-size: 1.25rem;
        font-weight: 500;
        color: #E0E7FF;
        animation: fadeInUp 0.8s ease-out 0.3s forwards;
        opacity: 0;
      }

      .welcome-subtext {
        margin: 0;
        font-size: 1rem;
        color: #A0AEC0;
        animation: fadeInUp 0.8s ease-out 0.5s forwards;
        opacity: 0;
      }

      .enter-button {
        position: relative;
        padding: 1rem 2.5rem;
        font-size: 1.1rem;
        font-weight: 600;
        letter-spacing: 0.03em;
        color: white;
        background: linear-gradient(135deg, #8B5CF6 0%, #EC4899 50%, #06B6D4 100%);
        background-size: 200% 200%;
        border: 2px solid transparent;
        border-radius: 12px;
        cursor: pointer;
        overflow: hidden;
        transition: all 0.4s ease;
        animation: scaleIn 0.8s ease-out 0.7s backwards;
      }

      .enter-button:hover {
        transform: translateY(-4px);
        animation: rainbowGlow 2s ease-in-out infinite;
      }

      .enter-button:active {
        transform: translateY(-2px);
      }

      .button-text {
        position: relative;
        z-index: 2;
      }

      .button-shine {
        position: absolute;
        inset: 0;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
        animation: rainbowShimmer 2s ease-in-out infinite;
      }

      .redirect-info {
        position: fixed;
        bottom: 2rem;
        left: 50%;
        transform: translateX(-50%);
        color: #A0AEC0;
        font-size: 0.9rem;
        z-index: 10;
      }

      @keyframes floatNode {
        0%, 100% {
          transform: translateY(0px) translateX(0px) scale(1);
          opacity: 0.6;
        }
        33% {
          transform: translateY(-30px) translateX(20px) scale(1.1);
          opacity: 0.8;
        }
        66% {
          transform: translateY(30px) translateX(-20px) scale(0.9);
          opacity: 0.4;
        }
      }

      @keyframes floatCard {
        0%, 100% {
          transform: translateY(0px) rotate(0deg);
          opacity: 0.3;
        }
        50% {
          transform: translateY(-40px) rotate(5deg);
          opacity: 0.6;
        }
      }

      @keyframes shimmer {
        0% {
          transform: translateX(-100%) translateY(-100%) rotate(45deg);
        }
        100% {
          transform: translateX(100%) translateY(100%) rotate(45deg);
        }
      }

      @keyframes particle-float {
        0% {
          transform: translateY(100vh) translateX(0);
          opacity: 0;
        }
        10% {
          opacity: 0.5;
        }
        90% {
          opacity: 0.5;
        }
        100% {
          transform: translateY(-100vh) translateX(100px);
          opacity: 0;
        }
      }

      @keyframes typewriter {
        to {
          opacity: 1;
        }
      }

      @keyframes fadeInUp {
        from {
          opacity: 0;
          transform: translateY(20px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      @keyframes scaleIn {
        to {
          opacity: 1;
          transform: scale(1);
        }
      }

      @keyframes fadeIn {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }

      @keyframes glow {
        0%, 100% {
          opacity: 0.5;
        }
        50% {
          opacity: 1;
        }
      }

      @media (max-width: 768px) {
        .welcome-title {
          font-size: 2rem;
        }

        .welcome-subtitle {
          font-size: 1rem;
        }

        .welcome-subtext {
          font-size: 0.9rem;
        }

        .enter-button {
          padding: 0.8rem 2rem;
          font-size: 1rem;
        }

        .nft-card {
          width: 80px;
          height: 110px;
        }
      }
    `,
  ],
})
export class WelcomeComponent implements OnInit, OnDestroy {
  blockchainNodes: { x: number; y: number; delay: number }[] = [];
  nftCards: { x: number; y: number; delay: number }[] = [];
  particleArray: number[] = [];
  titleChars: string[] = [];
  showRedirectInfo = false;
  redirectCounter = 5;
  private redirectInterval: any;
  Math = Math;

  constructor(public router: Router) {}

  ngOnInit() {
    // Generate blockchain nodes
    this.blockchainNodes = Array.from({ length: 15 }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 2,
    }));

    // Generate NFT cards
    this.nftCards = Array.from({ length: 6 }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 3,
    }));

    // Generate particles
    this.particleArray = Array.from({ length: 30 }, (_, i) => i);

    // Split title into characters
    this.titleChars = 'SkillChain'.split('');

    // Auto-redirect after 5 seconds
    setTimeout(() => {
      this.showRedirectInfo = true;
      this.redirectInterval = setInterval(() => {
        this.redirectCounter--;
        if (this.redirectCounter === 0) {
          this.handleEnter();
        }
      }, 1000);
    }, 3000);
  }

  handleEnter() {
    if (this.redirectInterval) {
      clearInterval(this.redirectInterval);
    }
    // Smooth transition
    const container = document.querySelector('.welcome-container');
    if (container) {
      (container as HTMLElement).style.animation = 'fadeOut 0.6s ease-out forwards';
    }
    setTimeout(() => {
      this.router.navigate(['/home']);
    }, 400);
  }

  ngOnDestroy() {
    if (this.redirectInterval) {
      clearInterval(this.redirectInterval);
    }
  }
}
