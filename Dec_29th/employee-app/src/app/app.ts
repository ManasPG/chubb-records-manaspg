import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  template: `
    <nav>
      <a routerLink="/">Home</a> |
      <a routerLink="/employees">Employees</a> |
      <a routerLink="/contact">Contact Us</a>
    </nav>
    <router-outlet />
  `
})
export class App {}