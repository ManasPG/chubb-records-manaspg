import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink, RouterOutlet],
  template: `
    <h2>My Dashboard</h2>
    <nav aria-label="Dashboard navigation">
      <a routerLink="profile">Profile</a> | <a routerLink="progress">Progress</a>
    </nav>
    <hr />
    <router-outlet></router-outlet>
  `,
})
export class Dashboard {}
