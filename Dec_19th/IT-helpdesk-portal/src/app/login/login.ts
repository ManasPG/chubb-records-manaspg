import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth';

@Component({
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  private auth = inject(AuthService);
  private router = inject(Router);
  username = '';
  password = '';
  error = signal('');

  submit(): void {
    this.auth.login(this.username, this.password).subscribe(user => {
      if (!user) {
        this.error.set('Invalid username or password');
        return;
      }
      this.router.navigate(['/home']);
    });
  }
}
