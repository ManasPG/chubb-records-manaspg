import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Employee } from './employee/employee';

@Component({
  imports: [RouterOutlet, Employee],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  name = 'Rahul Sharma';
  salary = 85000;
  department = 'IT';

  updateSalary(newSalary: number) {
    this.salary = newSalary;
  }
}
