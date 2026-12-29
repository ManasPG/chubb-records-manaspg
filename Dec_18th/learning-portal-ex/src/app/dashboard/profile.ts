import { Component, inject } from '@angular/core';
import { Auth } from '../auth';

@Component({
  selector: 'app-profile',
  template: `
    <h3>Profile</h3>
    @if (auth.user(); as user) {
      <p>Name: {{ user.name }}</p>
      <p>Username: {{ user.username }}</p>
      <p>Email: {{ user.email }}</p>
    }
  `,
})
export class Profile {
  readonly auth = inject(Auth);
}
