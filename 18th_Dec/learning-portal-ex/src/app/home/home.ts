import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  template: `
    <h2>Home</h2>
    <p>Welcome to the Learning Portal.</p>
    <a routerLink="/courses">Browse courses</a>
  `,
})
export class Home {}
