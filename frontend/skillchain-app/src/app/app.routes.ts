import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login.component').then((m) => m.LoginComponent),
  },
  {
    path: 'verify/:tokenId',
    loadComponent: () => import('./features/verify/public-verify.component').then((m) => m.PublicVerifyComponent),
  },
  {
    path: 'institution',
    canActivate: [authGuard],
    data: { roles: ['institution'] },
    loadChildren: () => import('./features/institution/institution.routes').then((m) => m.INSTITUTION_ROUTES),
  },
  {
    path: 'student',
    canActivate: [authGuard],
    data: { roles: ['student'] },
    loadChildren: () => import('./features/student/student.routes').then((m) => m.STUDENT_ROUTES),
  },
  {
    path: 'employer',
    canActivate: [authGuard],
    data: { roles: ['employer'] },
    loadChildren: () => import('./features/employer/employer.routes').then((m) => m.EMPLOYER_ROUTES),
  },
  { path: '**', redirectTo: 'login' },
];
