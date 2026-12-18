import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-progress',
  imports: [RouterLink],
  template: `
    <h3>Progress</h3>
    <p>No courses completed yet.</p>
    <a routerLink="/courses">Browse courses</a>
  `,
})
export class Progress {}
