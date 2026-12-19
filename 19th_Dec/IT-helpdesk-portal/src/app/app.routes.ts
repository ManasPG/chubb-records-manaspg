import { Routes } from '@angular/router';
import { authGuard, adminGuard } from './auth-guard';
import { ticketResolver } from './ticket-resolver';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'login', loadComponent: () => import('./login/login').then(m => m.Login) },
  { path: 'home', loadComponent: () => import('./home/home').then(m => m.Home), canActivate: [authGuard] },
  {
    path: 'dashboard',
    loadComponent: () => import('./dashboard/dashboard').then(m => m.Dashboard),
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'tickets', pathMatch: 'full' },
      { path: 'tickets', loadComponent: () => import('./tickets/tickets').then(m => m.Tickets) },
      {
        path: 'tickets/:id',
        loadComponent: () => import('./ticket-details/ticket-details').then(m => m.TicketDetails),
        resolve: { ticket: ticketResolver }
      },
      { path: 'raise', loadComponent: () => import('./raise-ticket/raise-ticket').then(m => m.RaiseTicket) },
      { path: 'summary', loadComponent: () => import('./summary/summary').then(m => m.Summary) }
    ]
  },
  { path: 'admin', loadComponent: () => import('./admin/admin').then(m => m.Admin), canActivate: [adminGuard] },
  { path: 'access-denied', loadComponent: () => import('./access-denied/access-denied').then(m => m.AccessDenied), canActivate: [authGuard] },
  { path: '**', redirectTo: 'home' }
];
