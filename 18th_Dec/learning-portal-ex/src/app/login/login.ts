import { Component, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { Auth } from '../auth';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
})
export class Login {
  private readonly auth = inject(Auth);
  private readonly router = inject(Router);
  readonly errorMessage = signal('');
  username = '';
  password = '';

  async login(form: NgForm) {
    this.errorMessage.set('');
    if (form.invalid) {
      this.errorMessage.set('Enter your username and password.');
      return;
    }

    if (!this.auth.login(this.username, this.password)) {
      this.errorMessage.set('Invalid username or password.');
      return;
    }

    await this.router.navigate(['/dashboard']);
  }
}
