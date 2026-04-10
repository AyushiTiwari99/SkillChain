export type UserRole = 'institution' | 'student' | 'employer';

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  access_token: string;
  token_type: string;
  role: UserRole;
  wallet: string;
}

export interface IssueCertificateRequest {
  studentWallet: string;
  studentName: string;
  courseName: string;
  grade: string;
}

export interface IssueCertificateResponse {
  tokenId: number;
  message: string;
  studentName: string;
  courseName: string;
}

export interface Certificate {
  tokenId: number;
  studentName: string;
  courseName: string;
  grade: string;
  issuedDate: number;
  institution: string;
  holder: string;
  isRevoked: boolean;
  isValid: boolean;
  qrCode?: string;
}

export interface SkillSuggestion {
  title: string;
  description: string;
}
