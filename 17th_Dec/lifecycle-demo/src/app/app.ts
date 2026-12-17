// import { Component, signal } from '@angular/core';
// import { Employee } from './employee/employee';

// @Component({
//   selector: 'app-root',
//   imports: [Employee],
//   templateUrl: './app.html',
//   styleUrl: './app.css'
// })
// export class App {

//   showEmployee = signal(false);

//   salary = signal(50000);

//   showComponent() {
//     this.showEmployee.set(true);
//   }

//   hideComponent() {
//     this.showEmployee.set(false);
//   }

//   increaseSalary() {
//     this.salary.update(value => value + 5000);
//   }

// }

// import { Component } from '@angular/core';
// import { Highlight } from './highlight';

// @Component({
//   selector: 'app-root',
//   imports: [Highlight],
//   templateUrl: './app.html',
//   styleUrl: './app.css'
// })
// export class App {

// }

import { Component } from '@angular/core';
import { MaskPipe } from './mask-pipe';

@Component({
  selector: 'app-root',
  imports: [MaskPipe],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  policyNumber="123456789";
  accountNumber="123456789";
  mobileNumber="123456789";
}
