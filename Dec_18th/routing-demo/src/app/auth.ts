import { computed, inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

interface LoginResponse {
  accessToken: string;
  username: string;
  firstName: string;
}

@Injectable({
  providedIn: 'root'
})
export class Auth {
  private http = inject(HttpClient);

  token = signal(localStorage.getItem('accessToken') ?? '');
  role = signal(localStorage.getItem('role') ?? '');
  isLoggedIn = computed(() => this.token() !== '');

  login(username: string, password: string): boolean | Observable<LoginResponse> {
    if (username === 'admin' && password === '1234') {
      localStorage.setItem('accessToken', 'local-admin-token');
      localStorage.setItem('role', 'admin');
      this.token.set('local-admin-token');
      this.role.set('admin');
      return true;
    }

    if (username === 'admin') {
      return false;
    }

    return this.http.post<LoginResponse>(
      'https://dummyjson.com/auth/login',
      { username, password }
    ).pipe(
      tap(response => {
        localStorage.setItem('accessToken', response.accessToken);
        localStorage.setItem('role', 'user');
        this.token.set(response.accessToken);
        this.role.set('user');
      })
    );
  }

  logout() {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('role');
    this.token.set('');
    this.role.set('');
  }
}