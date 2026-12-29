import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { isObservable } from 'rxjs';
import { Auth } from '../auth';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  auth = inject(Auth);
  router = inject(Router);

  errorMessage = signal('');

  login(username: string, password: string) {

    const result = this.auth.login(username, password);
    if (result === true) {
      this.router.navigate(['/payroll']);
    } else if (result === false) {
      this.errorMessage.set('Invalid username or password');
    } else if (isObservable(result)) {
      result.subscribe({
        next: () => this.router.navigate(['/payroll']),
        error: () => this.errorMessage.set('Invalid username or password')
      });
    }

  }

}