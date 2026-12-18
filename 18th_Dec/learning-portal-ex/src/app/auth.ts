import { Injectable, computed, signal } from '@angular/core';

interface User {
  readonly name: string;
  readonly username: string;
  readonly email: string;
}

@Injectable({ providedIn: 'root' })
export class Auth {
  private readonly userState = signal<User | null>(null);
  readonly user = this.userState.asReadonly();
  readonly isLoggedIn = computed(() => this.user() !== null);

  login(username: string, password: string): boolean {
    if (username !== 'emilys' || password !== 'emilyspass') {
      return false;
    }

    this.userState.set({
      name: 'Emily Johnson',
      username: 'emilys',
      email: 'emily.johnson@x.dummyjson.com',
    });
    return true;
  }

  logout(): void {
    this.userState.set(null);
  }
}
