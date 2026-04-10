import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="landing-container">
      <!-- Navbar -->
      <nav class="navbar">
        <div class="navbar-content">
          <div class="logo">SkillChain</div>
          <button class="nav-login-btn" (click)="router.navigate(['/login'])">Login</button>
        </div>
      </nav>

      <!-- Hero Section -->
      <section class="hero-section">
        <div class="hero-background">
          <div class="hero-glow hero-glow-1"></div>
          <div class="hero-glow hero-glow-2"></div>
        </div>

        <div class="hero-content">
          <h1 class="hero-title">Your Skills.<br /><span class="gradient-text">Your Proof.</span><br />Your Blockchain.</h1>
          <p class="hero-subtitle">Issue, store, and verify tamper-proof NFT credentials on the blockchain</p>

          <div class="hero-buttons">
            <button class="btn btn-primary" (click)="scrollToSection('who-can-use')">Get Started</button>
            <button class="btn btn-secondary" (click)="scrollToSection('how-it-works')">See How It Works</button>
          </div>

          <div class="nft-certificate-3d">
            <div class="certificate-card">
              <div class="certificate-inner">
                <div class="certificate-shine"></div>
                <div class="certificate-content">
                  <div class="cert-badge">NFT</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Stats Section -->
      <section class="stats-section">
        <div class="stats-container">
          <div class="stat-card" [ngClass]="'color-' + i" *ngFor="let stat of stats; let i = index">
            <div class="stat-number">{{ stat.number }}</div>
            <div class="stat-label">{{ stat.label }}</div>
          </div>
        </div>
      </section>

      <!-- How It Works Section -->
      <section class="how-it-works-section" #howItWorks>
        <h2 class="section-title">How It Works</h2>
        <div class="steps-container">
          <div class="step-card" *ngFor="let step of steps; let i = index">
            <div class="step-number">{{ i + 1 }}</div>
            <div class="step-icon">{{ step.icon }}</div>
            <h3 class="step-title">{{ step.title }}</h3>
            <p class="step-description">{{ step.description }}</p>
          </div>
        </div>
      </section>

      <!-- Features Section -->
      <section class="features-section">
        <h2 class="section-title">Features</h2>
        <div class="features-grid">
          <div class="feature-card" [ngClass]="'color-' + i" *ngFor="let feature of features; let i = index">
            <div class="feature-icon">{{ feature.icon }}</div>
            <h3 class="feature-title">{{ feature.title }}</h3>
            <p class="feature-description">{{ feature.description }}</p>
          </div>
        </div>
      </section>

      <!-- Who Can Use Section (Most Important) -->
      <section class="who-can-use-section" #whoCanUse>
        <h2 class="section-title">Who Can Use SkillChain?</h2>
        <div class="roles-container">
          <!-- Institution Card -->
          <div class="role-card institution-card" (click)="goToLoginWithRole('institution')">
            <div class="role-header">
              <div class="role-icon">🏫</div>
              <h3 class="role-title">Institution</h3>
            </div>
            <p class="role-description">Issue tamper-proof NFT certificates to your graduates and students instantly</p>
            <button class="role-button">Login as Institution</button>
            <div class="card-glow"></div>
          </div>

          <!-- Student Card -->
          <div class="role-card student-card" (click)="goToLoginWithRole('student')">
            <div class="role-header">
              <div class="role-icon">👨‍🎓</div>
              <h3 class="role-title">Student</h3>
            </div>
            <p class="role-description">Access your Skill Passport and showcase your verified credentials</p>
            <button class="role-button">Login as Student</button>
            <div class="card-glow"></div>
          </div>

          <!-- Employer Card -->
          <div class="role-card employer-card" (click)="goToLoginWithRole('employer')">
            <div class="role-header">
              <div class="role-icon">💼</div>
              <h3 class="role-title">Employer</h3>
            </div>
            <p class="role-description">Verify credentials instantly with blockchain-backed security</p>
            <button class="role-button">Login as Employer</button>
            <div class="card-glow"></div>
          </div>
        </div>
      </section>

      <!-- Footer -->
      <footer class="footer">
        <div class="footer-content">
          <div class="footer-logo">SkillChain</div>
          <p class="footer-text">Built with Angular • FastAPI • Solidity</p>
          <p class="footer-credit">Team Insight Consultants &copy; 2026</p>
        </div>
      </footer>
    </div>
  `,
  styles: [
    `
      .landing-container {
        position: relative;
        min-height: 100vh;
        background: linear-gradient(135deg, #0f172a 0%, #1a1f3a 50%, #0f172a 100%);
        color: #eaf0ff;
        overflow-x: hidden;
      }

      /* Navbar */
      .navbar {
        position: sticky;
        top: 0;
        z-index: 100;
        background: rgba(10, 10, 26, 0.9);
        backdrop-filter: blur(10px);
        border-bottom: 1px solid rgba(139, 92, 246, 0.2);
      }

      .navbar-content {
        max-width: 1200px;
        margin: 0 auto;
        padding: 1rem 2rem;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }

      .logo {
        font-size: 1.5rem;
        font-weight: 700;
        background: linear-gradient(120deg, #8B5CF6, #EC4899 30%, #06B6D4);
        background-size: 200% 200%;
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        animation: gradientShift 6s ease infinite;
      }

      .nav-login-btn {
        padding: 0.6rem 1.5rem;
        background: linear-gradient(135deg, #8B5CF6, #EC4899);
        color: white;
        border: none;
        border-radius: 8px;
        cursor: pointer;
        font-weight: 600;
        transition: all 0.3s ease;
        box-shadow: 0 0 20px rgba(139, 92, 246, 0.4);
      }

      .nav-login-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 0 30px rgba(139, 92, 246, 0.6), 0 0 40px rgba(236, 72, 153, 0.3);
      }

      /* Hero Section */
      .hero-section {
        position: relative;
        min-height: 90vh;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        padding: 4rem 2rem;
      }

      .hero-background {
        position: absolute;
        inset: 0;
        pointer-events: none;
        z-index: 1;
      }

      .hero-glow {
        position: absolute;
        border-radius: 50%;
        filter: blur(80px);
        opacity: 0.3;
      }

      .hero-glow-1 {
        width: 500px;
        height: 500px;
        background: radial-gradient(circle, #7c3aed, transparent);
        top: -200px;
        right: -200px;
        animation: float 8s ease-in-out infinite;
      }

      .hero-glow-2 {
        width: 400px;
        height: 400px;
        background: radial-gradient(circle, #0d9488, transparent);
        bottom: -100px;
        left: -100px;
        animation: float 10s ease-in-out infinite reverse;
      }

      .hero-content {
        position: relative;
        z-index: 3;
        max-width: 1000px;
        margin: 0 auto;
        text-align: center;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 4rem;
        align-items: center;
      }

      .hero-title {
        font-size: clamp(2rem, 6vw, 3.5rem);
        font-weight: 800;
        margin: 0;
        line-height: 1.2;
        animation: fadeInDown 0.8s ease-out;
        color: #FFFFFF;
      }

      .gradient-text {
        background: linear-gradient(120deg, #EC4899, #8B5CF6 30%, #06B6D4);
        background-size: 200% 200%;
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        animation: gradientShift 6s ease infinite;
      }

      .hero-subtitle {
        font-size: 1.1rem;
        color: #A0AEC0;
        margin: 1rem 0 2rem;
        animation: fadeInUp 0.8s ease-out 0.2s both;
      }

      .hero-buttons {
        display: flex;
        gap: 1rem;
        animation: fadeInUp 0.8s ease-out 0.4s both;
      }

      .btn {
        padding: 1rem 2rem;
        border: none;
        border-radius: 10px;
        font-size: 1rem;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
      }

      .btn-primary {
        background: linear-gradient(135deg, #8B5CF6, #EC4899);
        color: white;
        box-shadow: 0 0 30px rgba(139, 92, 246, 0.4);
      }

      .btn-primary:hover {
        transform: translateY(-4px);
        animation: rainbowGlow 2s ease-in-out infinite;
      }

      .btn-secondary {
        background: transparent;
        color: #A78BFA;
        border: 2px solid #8B5CF6;
      }

      .btn-secondary:hover {
        background: rgba(139, 92, 246, 0.1);
        transform: translateY(-4px);
      }

      .nft-certificate-3d {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        animation: fadeInRight 0.8s ease-out 0.3s both;
      }

      .certificate-card {
        width: 280px;
        height: 380px;
        border-radius: 16px;
        background: linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(6, 182, 212, 0.2));
        border: 2px solid rgba(8B, 5CF6, 0.3);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        overflow: hidden;
        position: relative;
        animation: rotate3d 6s ease-in-out infinite;
        box-shadow: 0 20px 60px rgba(139, 92, 246, 0.3);
      }

      .certificate-inner {
        position: relative;
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, rgba(236, 72, 153, 0.1), rgba(6, 182, 212, 0.1));
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .certificate-shine {
        position: absolute;
        top: -50%;
        left: -50%;
        width: 100%;
        height: 100%;
        background: linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.1), transparent);
        animation: shimmer 3s infinite;
      }

      .certificate-content {
        position: relative;
        z-index: 2;
      }

      .cert-badge {
        font-size: 3rem;
        font-weight: 800;
        background: linear-gradient(120deg, #a78bfa, #7c3aed 30%, #0d9488);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
      }

      /* Stats Section */
      .stats-section {
        padding: 4rem 2rem;
        position: relative;
        z-index: 2;
      }

      .stats-container {
        max-width: 1200px;
        margin: 0 auto;
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 2rem;
      }

      .stat-card {
        text-align: center;
        padding: 2rem;
        border-radius: 12px;
        background: rgba(18, 18, 42, 0.7);
        border: 2px solid;
        backdrop-filter: blur(10px);
        animation: fadeInUp 0.8s ease-out;
        transition: all 0.3s ease;
      }

      .stat-card.color-0 {
        border-color: rgba(139, 92, 246, 0.4);
        box-shadow: 0 0 20px rgba(139, 92, 246, 0.3);
      }

      .stat-card.color-0:hover {
        box-shadow: 0 0 40px rgba(139, 92, 246, 0.6);
      }

      .stat-card.color-1 {
        border-color: rgba(6, 182, 212, 0.4);
        box-shadow: 0 0 20px rgba(6, 182, 212, 0.3);
      }

      .stat-card.color-1:hover {
        box-shadow: 0 0 40px rgba(6, 182, 212, 0.6);
      }

      .stat-card.color-2 {
        border-color: rgba(16, 185, 129, 0.4);
        box-shadow: 0 0 20px rgba(16, 185, 129, 0.3);
      }

      .stat-card.color-2:hover {
        box-shadow: 0 0 40px rgba(16, 185, 129, 0.6);
      }

      .stat-card.color-3 {
        border-color: rgba(236, 72, 153, 0.4);
        box-shadow: 0 0 20px rgba(236, 72, 153, 0.3);
      }

      .stat-card.color-3:hover {
        box-shadow: 0 0 40px rgba(236, 72, 153, 0.6);
      }

      .stat-number {
        font-size: 2.5rem;
        font-weight: 800;
        background: linear-gradient(120deg, #A78BFA, #8B5CF6 30%, #06B6D4);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
      }

      .stat-label {
        color: #A0AEC0;
        margin-top: 0.5rem;
        font-weight: 500;
      }

      /* Section Title */
      .section-title {
        text-align: center;
        font-size: clamp(2rem, 5vw, 3rem);
        font-weight: 800;
        margin-bottom: 3rem;
        background: linear-gradient(120deg, #8B5CF6, #EC4899 30%, #06B6D4);
        background-size: 200% 200%;
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
      }

      .section-title {
        text-align: center;
        font-size: clamp(2rem, 5vw, 3rem);
        font-weight: 800;
        margin-bottom: 3rem;
        background: linear-gradient(120deg, #8B5CF6, #EC4899 30%, #06B6D4);
        background-size: 200% 200%;
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        animation: gradientShift 6s ease infinite;
      }

      /* How It Works Section */
      .how-it-works-section {
        padding: 4rem 2rem;
        position: relative;
        z-index: 2;
        background: linear-gradient(135deg, rgba(139, 92, 246, 0.05), rgba(6, 182, 212, 0.05));
      }

      .steps-container {
        max-width: 1200px;
        margin: 0 auto;
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        gap: 2rem;
      }

      .step-card {
        padding: 2rem;
        border-radius: 12px;
        background: rgba(18, 18, 42, 0.6);
        border: 2px solid;
        backdrop-filter: blur(10px);
        text-align: center;
        transition: all 0.3s ease;
        animation: fadeInUp 0.8s ease-out;
      }

      .step-card:nth-child(1) {
        border-color: rgba(139, 92, 246, 0.4);
        box-shadow: 0 0 20px rgba(139, 92, 246, 0.3);
      }

      .step-card:nth-child(1):hover {
        transform: translateY(-8px);
        box-shadow: 0 20px 40px rgba(139, 92, 246, 0.4);
      }

      .step-card:nth-child(2) {
        border-color: rgba(236, 72, 153, 0.4);
        box-shadow: 0 0 20px rgba(236, 72, 153, 0.3);
      }

      .step-card:nth-child(2):hover {
        transform: translateY(-8px);
        box-shadow: 0 20px 40px rgba(236, 72, 153, 0.4);
      }

      .step-card:nth-child(3) {
        border-color: rgba(6, 182, 212, 0.4);
        box-shadow: 0 0 20px rgba(6, 182, 212, 0.3);
      }

      .step-card:nth-child(3):hover {
        transform: translateY(-8px);
        box-shadow: 0 20px 40px rgba(6, 182, 212, 0.4);
      }

      .step-number {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: linear-gradient(135deg, #8B5CF6, #EC4899);
        font-size: 1.5rem;
        font-weight: 800;
        margin-bottom: 1rem;
      }

      .step-icon {
        font-size: 2.5rem;
        margin-bottom: 1rem;
      }

      .step-title {
        font-size: 1.3rem;
        font-weight: 700;
        margin: 1rem 0;
        color: #FFFFFF;
      }

      .step-description {
        color: #A0AEC0;
        line-height: 1.6;
      }

      /* Features Section */
      .features-section {
        padding: 4rem 2rem;
        position: relative;
        z-index: 2;
      }

      .features-grid {
        max-width: 1200px;
        margin: 0 auto;
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 2rem;
      }

      .feature-card {
        padding: 2rem;
        border-radius: 12px;
        background: rgba(18, 18, 42, 0.6);
        border: 2px solid;
        backdrop-filter: blur(10px);
        transition: all 0.3s ease;
        animation: fadeInUp 0.8s ease-out;
      }

      .feature-card.color-0 {
        border-color: rgba(139, 92, 246, 0.4);
        box-shadow: 0 0 20px rgba(139, 92, 246, 0.3);
      }

      .feature-card.color-0:hover {
        transform: translateY(-8px);
        box-shadow: 0 20px 40px rgba(139, 92, 246, 0.4);
      }

      .feature-card.color-1 {
        border-color: rgba(6, 182, 212, 0.4);
        box-shadow: 0 0 20px rgba(6, 182, 212, 0.3);
      }

      .feature-card.color-1:hover {
        transform: translateY(-8px);
        box-shadow: 0 20px 40px rgba(6, 182, 212, 0.4);
      }

      .feature-card.color-2 {
        border-color: rgba(236, 72, 153, 0.4);
        box-shadow: 0 0 20px rgba(236, 72, 153, 0.3);
      }

      .feature-card.color-2:hover {
        transform: translateY(-8px);
        box-shadow: 0 20px 40px rgba(236, 72, 153, 0.4);
      }

      .feature-card.color-3 {
        border-color: rgba(249, 115, 22, 0.4);
        box-shadow: 0 0 20px rgba(249, 115, 22, 0.3);
      }

      .feature-card.color-3:hover {
        transform: translateY(-8px);
        box-shadow: 0 20px 40px rgba(249, 115, 22, 0.4);
      }

      .feature-card.color-4 {
        border-color: rgba(16, 185, 129, 0.4);
        box-shadow: 0 0 20px rgba(16, 185, 129, 0.3);
      }

      .feature-card.color-4:hover {
        transform: translateY(-8px);
        box-shadow: 0 20px 40px rgba(16, 185, 129, 0.4);
      }

      .feature-card.color-5 {
        border-color: rgba(59, 130, 246, 0.4);
        box-shadow: 0 0 20px rgba(59, 130, 246, 0.3);
      }

      .feature-card.color-5:hover {
        transform: translateY(-8px);
        box-shadow: 0 20px 40px rgba(59, 130, 246, 0.4);
      }

      .feature-icon {
        font-size: 2.5rem;
        margin-bottom: 1rem;
      }

      .feature-title {
        font-size: 1.2rem;
        font-weight: 700;
        margin: 1rem 0;
        color: #FFFFFF;
      }

      .feature-description {
        color: #A0AEC0;
        line-height: 1.6;
      }

      /* Who Can Use Section */
      .who-can-use-section {
        padding: 4rem 2rem;
        position: relative;
        z-index: 2;
        background: linear-gradient(135deg, rgba(6, 182, 212, 0.05), rgba(139, 92, 246, 0.05));
      }

      .roles-container {
        max-width: 1200px;
        margin: 0 auto;
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 2.5rem;
      }

      .role-card {
        position: relative;
        padding: 2.5rem;
        border-radius: 16px;
        background: rgba(18, 18, 42, 0.7);
        border: 2px solid;
        backdrop-filter: blur(10px);
        cursor: pointer;
        transition: all 0.4s ease;
        animation: fadeInUp 0.8s ease-out;
        overflow: hidden;
      }

      .role-card::before {
        content: '';
        position: absolute;
        inset: 0;
        border-radius: 16px;
        padding: 2px;
        background: linear-gradient(135deg, transparent, rgba(255, 255, 255, 0.1), transparent);
        -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
        -webkit-mask-composite: xor;
        mask-composite: exclude;
        opacity: 0;
        transition: opacity 0.4s ease;
      }

      .role-card:hover::before {
        opacity: 1;
      }

      .institution-card {
        border-color: rgba(139, 92, 246, 0.4);
      }

      .institution-card:hover {
        border-color: #8B5CF6;
        background: linear-gradient(135deg, rgba(139, 92, 246, 0.15), rgba(139, 92, 246, 0.05));
        transform: translateY(-12px);
        box-shadow: 0 20px 60px rgba(139, 92, 246, 0.4);
      }

      .student-card {
        border-color: rgba(6, 182, 212, 0.4);
      }

      .student-card:hover {
        border-color: #06B6D4;
        background: linear-gradient(135deg, rgba(6, 182, 212, 0.15), rgba(6, 182, 212, 0.05));
        transform: translateY(-12px);
        box-shadow: 0 20px 60px rgba(6, 182, 212, 0.4);
      }

      .employer-card {
        border-color: rgba(249, 115, 22, 0.4);
      }

      .employer-card:hover {
        border-color: #F97316;
        background: linear-gradient(135deg, rgba(249, 115, 22, 0.15), rgba(249, 115, 22, 0.05));
        transform: translateY(-12px);
        box-shadow: 0 20px 60px rgba(249, 115, 22, 0.4);
      }

      .role-header {
        text-align: center;
        margin-bottom: 1.5rem;
      }

      .role-icon {
        font-size: 3rem;
        display: block;
        margin-bottom: 1rem;
      }

      .role-title {
        font-size: 1.5rem;
        font-weight: 700;
        margin: 0;
        background: linear-gradient(120deg, #A78BFA, #8B5CF6 30%, #06B6D4);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
      }

      .role-description {
        color: #A0AEC0;
        line-height: 1.6;
        margin: 1rem 0 2rem;
        font-size: 0.95rem;
      }

      .role-button {
        width: 100%;
        padding: 0.8rem 1.5rem;
        background: linear-gradient(135deg, #8B5CF6, #EC4899);
        color: white;
        border: none;
        border-radius: 8px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
        box-shadow: 0 0 20px rgba(139, 92, 246, 0.3);
      }

      .role-button:hover {
        transform: translateY(-2px);
        box-shadow: 0 0 30px rgba(139, 92, 246, 0.6), 0 0 40px rgba(236, 72, 153, 0.3);
      }

      .card-glow {
        position: absolute;
        inset: 0;
        border-radius: 16px;
        background: radial-gradient(circle at center, rgba(139, 92, 246, 0.1), transparent);
        opacity: 0;
        transition: opacity 0.4s ease;
        pointer-events: none;
      }

      .role-card:hover .card-glow {
        opacity: 1;
      }

      /* Footer */
      .footer {
        padding: 3rem 2rem;
        border-top: 1px solid rgba(139, 92, 246, 0.2);
        background: rgba(18, 18, 42, 0.8);
        position: relative;
        z-index: 2;
      }

      .footer-content {
        max-width: 1200px;
        margin: 0 auto;
        text-align: center;
      }

      .footer-logo {
        font-size: 1.3rem;
        font-weight: 700;
        background: linear-gradient(120deg, #8B5CF6, #EC4899 30%, #06B6D4);
        background-size: 200% 200%;
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        margin-bottom: 1rem;
        animation: gradientShift 6s ease infinite;
      }

      .footer-text,
      .footer-credit {
        color: #A0AEC0;
        margin: 0.5rem 0;
        font-size: 0.95rem;
      }

      /* Animations */
      @keyframes float {
        0%, 100% {
          transform: translateY(0px);
        }
        50% {
          transform: translateY(-40px);
        }
      }

      @keyframes fadeInDown {
        from {
          opacity: 0;
          transform: translateY(-20px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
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

      @keyframes fadeInRight {
        from {
          opacity: 0;
          transform: translateX(20px);
        }
        to {
          opacity: 1;
          transform: translateX(0);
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

      @keyframes rotate3d {
        0%, 100% {
          transform: rotateY(0deg) rotateX(5deg);
        }
        50% {
          transform: rotateY(15deg) rotateX(10deg);
        }
      }

      /* Responsive */
      @media (max-width: 768px) {
        .hero-content {
          grid-template-columns: 1fr;
          gap: 2rem;
        }

        .hero-title {
          font-size: 1.8rem;
        }

        .hero-buttons {
          flex-direction: column;
        }

        .certificate-card {
          width: 200px;
          height: 280px;
        }

        .stats-container {
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
        }

        .roles-container {
          grid-template-columns: 1fr;
        }

        .section-title {
          font-size: 2rem;
          margin-bottom: 2rem;
        }
      }
    `,
  ],
})
export class LandingComponent implements OnInit {
  stats = [
    { number: '3400+', label: 'Fake Certificates Detected' },
    { number: '5 sec', label: 'Verification Time' },
    { number: '100%', label: 'Tamper Proof' },
    { number: '0', label: 'Certificate Fraud Possible' },
  ];

  steps = [
    {
      icon: '📜',
      title: 'Institution Issues Certificate',
      description: 'Educational institutions issue NFT certificates to graduates instantly on the blockchain',
    },
    {
      icon: '👤',
      title: 'Student Receives in Skill Passport',
      description: 'Students receive their credentials in their digital Skill Passport for easy access',
    },
    {
      icon: '✅',
      title: 'Employer Verifies in Seconds',
      description: 'Employers can verify the authenticity of credentials in just 5 seconds using blockchain',
    },
  ];

  features = [
    { icon: '💎', title: 'NFT Certificates', description: 'Digital credentials as NFTs on blockchain' },
    { icon: '⚡', title: 'Instant Verification', description: 'Verify credentials in seconds' },
    { icon: '🤖', title: 'AI Skill Suggester', description: 'Get personalized skill recommendations' },
    { icon: '💼', title: 'Skill Passport', description: 'Manage all your credentials in one place' },
    { icon: '📱', title: 'QR Code Verify', description: 'Scan to verify certificates instantly' },
    { icon: '🔐', title: 'Blockchain Secured', description: 'Tamper-proof and immutable records' },
  ];

  constructor(public router: Router) {}

  ngOnInit(): void {}

  scrollToSection(sectionId: string) {
    const element = document.querySelector(`#${sectionId}`) || document.querySelector(`.${sectionId}-section`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  goToLoginWithRole(role: 'institution' | 'student' | 'employer') {
    this.router.navigate(['/login'], { queryParams: { role } });
  }
}
