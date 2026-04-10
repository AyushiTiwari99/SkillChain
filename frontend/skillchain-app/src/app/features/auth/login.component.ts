import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="login-scene">
      <div class="node-layer">
        <span
          class="node"
          *ngFor="let node of nodes; let i = index"
          [style.left.%]="node.x"
          [style.top.%]="node.y"
          [style.animation-delay.s]="i * 0.35"
        ></span>
      </div>
      <div class="page-shell center-layout">
        <div class="logo-wrap">
          <h1 class="brand">SkillChain</h1>
          <p class="tagline">Web3 NFT Certificate Platform</p>
        </div>
        <div class="login-card">
          <p class="muted">Sign in to manage and verify blockchain credentials.</p>
          <form [formGroup]="form" (ngSubmit)="submit()">
            <label>Username</label>
            <input type="text" formControlName="username" placeholder="institution1 / student1 / employer1" />

            <label>Password</label>
            <input type="password" formControlName="password" placeholder="Enter password" />

            <button class="btn login-btn" type="submit" [disabled]="form.invalid || loading">
              <span class="btn-spinner" *ngIf="loading"></span>
              {{ loading ? 'Signing in...' : 'Login to Dashboard' }}
            </button>
          </form>
          <p *ngIf="error" class="error-text">{{ error }}</p>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .login-scene {
        position: relative;
        min-height: 100vh;
        overflow: hidden;
        background:
          radial-gradient(circle at 20% 20%, rgba(122, 92, 255, 0.2), transparent 35%),
          radial-gradient(circle at 80% 10%, rgba(53, 223, 205, 0.2), transparent 40%),
          #080b14;
      }
      .node-layer {
        position: absolute;
        inset: 0;
        pointer-events: none;
      }
      .node {
        position: absolute;
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: linear-gradient(135deg, #8e6cff, #35dfcd);
        box-shadow: 0 0 16px rgba(122, 92, 255, 0.8);
        animation: floatNode 5s ease-in-out infinite;
      }
      .logo-wrap {
        text-align: center;
        margin-bottom: 1.2rem;
        animation: fadeInUp 0.9s ease both;
      }
      .brand {
        margin: 0;
        font-size: clamp(2.4rem, 5vw, 3.4rem);
        letter-spacing: 0.04em;
        background: linear-gradient(120deg, #c5b2ff, #7a5cff 45%, #35dfcd);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        text-shadow: 0 0 22px rgba(122, 92, 255, 0.45);
      }
      .tagline {
        margin-top: 0.35rem;
        color: #9ca9bd;
      }
      .login-card {
        width: min(470px, 94vw);
        padding: 1.4rem;
        border-radius: 20px;
        background: rgba(15, 21, 36, 0.5);
        backdrop-filter: blur(16px);
        -webkit-backdrop-filter: blur(16px);
        border: 1px solid transparent;
        box-shadow: 0 18px 45px rgba(0, 0, 0, 0.45);
        animation: fadeInUp 1.1s ease both;
        position: relative;
      }
      .login-card::before {
        content: "";
        position: absolute;
        inset: -1px;
        border-radius: inherit;
        background: linear-gradient(120deg, rgba(122, 92, 255, 0.8), rgba(53, 223, 205, 0.8), rgba(122, 92, 255, 0.8));
        background-size: 220% 220%;
        z-index: -1;
        animation: borderFlow 5s linear infinite;
      }
      .login-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 0.45rem;
        margin-top: 0.4rem;
        background-size: 180% 180%;
        background-image: linear-gradient(120deg, #7a5cff, #9367ff, #35dfcd);
        animation: borderFlow 4s linear infinite;
      }
      .btn-spinner {
        width: 16px;
        height: 16px;
        border-radius: 50%;
        border: 2px solid rgba(255, 255, 255, 0.35);
        border-top-color: #ffffff;
        animation: spin 0.8s linear infinite;
      }
      @keyframes floatNode {
        0%, 100% { transform: translateY(0px) scale(1); opacity: 0.75; }
        50% { transform: translateY(-20px) scale(1.2); opacity: 1; }
      }
      @keyframes borderFlow {
        0% { background-position: 0% 50%; }
        100% { background-position: 100% 50%; }
      }
      @keyframes fadeInUp {
        from { opacity: 0; transform: translateY(18px); }
        to { opacity: 1; transform: translateY(0); }
      }
      @keyframes spin {
        to { transform: rotate(360deg); }
      }
    `,
  ],
})
export class LoginComponent {
  loading = false;
  error = '';
  nodes = [
    { x: 10, y: 20 }, { x: 22, y: 62 }, { x: 33, y: 30 }, { x: 45, y: 70 },
    { x: 58, y: 22 }, { x: 65, y: 54 }, { x: 74, y: 14 }, { x: 84, y: 67 }, { x: 92, y: 38 },
  ];
  form = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
  });

  constructor(
    private readonly fb: FormBuilder,
    private readonly authService: AuthService,
    private readonly router: Router
  ) {
    if (this.authService.isAuthenticated()) {
      this.authService.redirectByRole();
    }
  }

  submit(): void {
    if (this.form.invalid) return;
    this.loading = true;
    this.error = '';

    this.authService.login(this.form.getRawValue() as { username: string; password: string }).subscribe({
      next: (res) => {
        this.loading = false;
        void this.router.navigate([`/${res.role}`]);
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.detail ?? 'Login failed.';
      },
    });
  }
}
