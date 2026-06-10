import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';
import { LoginComponent } from './features/auth/pages/login/login.component';
import { Dashboard } from './features/dashboard/pages/dashboard/dashboard';

export const routes: Routes = [
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'dashboard',
    component: Dashboard,
  },
  // {
  //   path: 'transactions',
  //   component: TransactionsComponent,
  //   canActivate: [authGuard],
  // },
  // {
  //   path: 'goals',
  //   component: GoalsComponent,
  //   canActivate: [authGuard],
  // },
  // {
  //   path: '',
  //   redirectTo: 'dashboard',
  //   pathMatch: 'full',
  // },
];
