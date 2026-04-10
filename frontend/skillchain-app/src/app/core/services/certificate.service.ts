import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  Certificate,
  IssueCertificateRequest,
  IssueCertificateResponse,
  SkillSuggestion,
} from '../models/app.models';
import { AuthService } from './auth.service';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class CertificateService {
  private readonly apiUrl = environment.apiBaseUrl;

  constructor(
    private readonly http: HttpClient,
    private readonly authService: AuthService
  ) {}

  private authHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    return new HttpHeaders({
      Authorization: `Bearer ${token ?? ''}`,
    });
  }

  issueCertificate(payload: IssueCertificateRequest): Observable<IssueCertificateResponse> {
    return this.http.post<IssueCertificateResponse>(`${this.apiUrl}/certificate/issue`, payload, {
      headers: this.authHeaders(),
    });
  }

  verifyCertificate(tokenId: number): Observable<Certificate> {
    return this.http.get<Certificate>(`${this.apiUrl}/certificate/verify/${tokenId}`, {
      headers: this.authHeaders(),
    });
  }

  verifyCertificatePublic(tokenId: number): Observable<Certificate> {
    return this.http.get<Certificate>(`${this.apiUrl}/certificate/public/verify/${tokenId}`);
  }

  getStudentCertificates(wallet: string): Observable<Certificate[]> {
    return this.http.get<Certificate[]>(`${this.apiUrl}/certificate/student/${wallet}`, {
      headers: this.authHeaders(),
    });
  }

  suggestSkills(certificateNames: string[]): Observable<SkillSuggestion[]> {
    return this.http.post<SkillSuggestion[]>(`${this.apiUrl}/ai/suggest-skills`, { certificates: certificateNames }, {
      headers: this.authHeaders(),
    });
  }
}
