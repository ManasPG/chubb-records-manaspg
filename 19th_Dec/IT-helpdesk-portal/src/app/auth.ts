import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { catchError, map, Observable, of } from 'rxjs';

export type UserRole = 'admin' | 'user';

export interface HelpdeskUser {
  username: string;
  role: UserRole;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly credentials: Record<string, { password: string; role: UserRole }> = {
    'admin': { password: 'admin123', role: 'admin' },
    'user': { password: 'user123', role: 'user' }
  };

  readonly currentUser = signal<HelpdeskUser | null>(this.restoreCurrentUser());
  readonly isLoggedIn = computed(() => this.currentUser() !== null);

  login(username: string, password: string): Observable<HelpdeskUser | null> {
    const account = this.credentials[username.trim().toLowerCase()];
    if (account && account.password === password) {
      const user: HelpdeskUser = {
        username: account.role === 'admin' ? 'demo-admin' : 'demo-user',
        role: account.role
      };
      this.setSession('demo-' + account.role + '-token', user);
      return of(user);
    }

    return this.http.post<{ accessToken: string; username: string }>(
      'https://dummyjson.com/auth/login',
      { username, password }
    ).pipe(
      map(response => {
        const role: UserRole =
          response.username.toLowerCase() === 'admin' || response.username.toLowerCase() === 'emilys'
            ? 'admin'
            : 'user';
        const user = { username: response.username, role };
        this.setSession(response.accessToken, user);
        return user;
      }),
      catchError(() => of(null))
    );
  }

  logout(): void {
    this.currentUser.set(null);
    localStorage.removeItem('accessToken');
    localStorage.removeItem('helpdeskUser');
  }

  private setSession(token: string, user: HelpdeskUser): void {
    localStorage.setItem('accessToken', token);
    localStorage.setItem('helpdeskUser', JSON.stringify(user));
    this.currentUser.set(user);
  }

  private restoreCurrentUser(): HelpdeskUser | null {
    if (typeof localStorage === 'undefined') return null;
    const token = localStorage.getItem('accessToken');
    const stored = localStorage.getItem('helpdeskUser');
    if (!token || !stored) return null;
    try {
      return JSON.parse(stored) as HelpdeskUser;
    } catch {
      return null;
    }
  }
}
