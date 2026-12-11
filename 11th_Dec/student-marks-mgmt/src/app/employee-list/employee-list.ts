import { Component } from '@angular/core';

interface Employee {
  id: number;
  name: string;
  department: string;
  salary: number;
}

type Department = 'IT' | 'HR' | 'Finance' | 'Sales' | 'Other';

@Component({
  selector: 'app-employee-list',
  imports: [],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css',
})
export class EmployeeList {
  showEmployees = true;

  employees: Employee[] = [
    { id: 101, name: 'Rahul', department: 'IT', salary: 85000 },
    { id: 102, name: 'Priya', department: 'HR', salary: 45000 },
    { id: 103, name: 'David', department: 'Finance', salary: 65000 },
    { id: 104, name: 'Sneha', department: 'IT', salary: 75000 },
    { id: 105, name: 'Arjun', department: 'Sales', salary: 50000 }
  ];

  selectedDepartment: Department = 'IT';

  toggleEmployees(): void {
    this.showEmployees = !this.showEmployees;
  }

  changeDepartment(department: Department): void {
    this.selectedDepartment = department;
  }

  deleteEmployee(id: number): void {
    this.employees = this.employees.filter(employee => employee.id !== id);
  }

  clearEmployees(): void {
    this.employees = [];
  }
}
