import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { LoginRequest, LoginResponse, UserRole } from '../models/app.models';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly apiUrl = environment.apiBaseUrl;
  private readonly tokenKey = 'skillchain_token';
  private readonly roleKey = 'skillchain_role';
  private readonly walletKey = 'skillchain_wallet';
  private readonly userState$ = new BehaviorSubject<{ role: UserRole | null; wallet: string | null }>({
    role: this.getRole(),
    wallet: this.getWallet(),
  });

  constructor(
    private readonly http: HttpClient,
    private readonly router: Router
  ) {}

  login(payload: LoginRequest): Observable<LoginResponse> {
    const body = {
      username: payload.username?.trim(),
      password: payload.password?.trim(),
    };

    return this.http.post<LoginResponse & { accessToken?: string }>(`${this.apiUrl}/auth/login`, body).pipe(
      tap((res) => {
        const token = res.access_token ?? res.accessToken ?? '';
        if (!token) {
          throw new Error('Login response did not include an access token');
        }
        localStorage.setItem(this.tokenKey, token);
        localStorage.setItem(this.roleKey, res.role);
        localStorage.setItem(this.walletKey, res.wallet);
        this.userState$.next({ role: res.role, wallet: res.wallet });
      })
    );
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.roleKey);
    localStorage.removeItem(this.walletKey);
    this.userState$.next({ role: null, wallet: null });
    void this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  getRole(): UserRole | null {
    return localStorage.getItem(this.roleKey) as UserRole | null;
  }

  getWallet(): string | null {
    return localStorage.getItem(this.walletKey);
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  redirectByRole(): void {
    const role = this.getRole();
    if (role === 'institution') {
      void this.router.navigate(['/institution']);
      return;
    }
    if (role === 'student') {
      void this.router.navigate(['/student']);
      return;
    }
    if (role === 'employer') {
      void this.router.navigate(['/employer']);
      return;
    }
    void this.router.navigate(['/login']);
  }
}
