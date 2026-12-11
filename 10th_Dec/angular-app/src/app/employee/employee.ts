import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-employee',
  styleUrl: './employee.css',
  templateUrl: './employee.html',
})
export class Employee {
  // One Way data binding -- Interpolation
  // Two way data binding -- ngModel
  employeeId = 101;
  employeeName = 'Rahul Sharma';
  designation = 'Software Architect';
  experience = 18;
  salary = 85000;
  department = 'IT';

  // After getting the data from the front end, we
  updateEmployeeDetails() {
    // call an api logic to update the employee details
    console.log('Employee details updated successfully');
  }
}