// import { Component, signal } from '@angular/core';
// import { RouterLink, RouterOutlet } from '@angular/router';

// @Component({
//   imports: [RouterOutlet, RouterLink],
//   selector: 'app-root',
//   styleUrl: './app.css',
//   templateUrl: './app.html',
// })
// export class App {
//   protected readonly title = signal('routing-demo');
// }


// import { Component } from '@angular/core';
// import { RouterLink, RouterOutlet } from '@angular/router';
// import { Login } from './login/login';

// @Component({
//   selector: 'app-root',
//   imports: [RouterLink, RouterOutlet,Login],
//   templateUrl: './app.html',
//   styleUrl: './app.css'
// })
// export class App {

// }


import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { Auth } from './auth';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  auth = inject(Auth);
  router = inject(Router);

  logout() {

    this.auth.logout();

    this.router.navigate(['/login']);

  }

}