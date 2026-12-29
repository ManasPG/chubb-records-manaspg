import { Routes } from '@angular/router';
import { authGuard } from './auth-guard';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./home/home').then((m) => m.Home),
  },
  {
    path: 'courses',
    loadComponent: () => import('./courses/courses').then((m) => m.Courses),
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () => import('./courses/course-list').then((m) => m.CourseList),
      },
      {
        path: ':id',
        loadComponent: () => import('./courses/course-details').then((m) => m.CourseDetails),
      },
    ],
  },
  {
    path: 'login',
    loadComponent: () => import('./login/login').then((m) => m.Login),
  },
  {
    path: 'dashboard',
    canActivate: [authGuard],
    canActivateChild: [authGuard],
    loadComponent: () => import('./dashboard/dashboard').then((m) => m.Dashboard),
    children: [
      { path: '', redirectTo: 'profile', pathMatch: 'full' },
      {
        path: 'profile',
        loadComponent: () => import('./dashboard/profile').then((m) => m.Profile),
      },
      {
        path: 'progress',
        loadComponent: () => import('./dashboard/progress').then((m) => m.Progress),
      },
    ],
  },
  {
    path: '**',
    loadComponent: () => import('./not-found/not-found').then((m) => m.NotFound),
  },
];
