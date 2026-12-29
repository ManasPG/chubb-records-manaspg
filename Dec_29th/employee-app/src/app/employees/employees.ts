import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface Employee {
  id: number;
  firstName: string;
  lastName: string;
  department: string;
  salary: number;
}

@Component({
  selector: 'app-employees',
  templateUrl: './employees.html'
})
export class Employees {
  private http = inject(HttpClient);
  employees = signal<Employee[]>([]);
  errorMessage = signal('');

  constructor() {
    this.http.get<Employee[]>('https://localhost:5241/api/employees').subscribe({
      next: data => this.employees.set(data),
      error: () => this.errorMessage.set('Could not load employees')
    });
  }
}