import { Component } from '@angular/core';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-emp-work-exp',
  styleUrl: './emp-work-exp.css',
  templateUrl: './emp-work-exp.html',
})
export class EmpWorkExp {
  employeeForm = new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: Validators.required }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    experiences: new FormArray([this.createExperience()], Validators.required),
  });

  submittedData: ReturnType<EmpWorkExp['employeeForm']['getRawValue']> | null = null;
  attemptedSubmit = false;

  get experiences() {
    return this.employeeForm.controls.experiences;
  }

  get totalExperience(): number {
    return this.experiences.controls.reduce(
      (total, experience) => total + (experience.controls.years.value ?? 0),
      0,
    );
  }

  addExperience(): void {
    this.experiences.push(this.createExperience());
  }

  removeExperience(index: number): void {
    this.experiences.removeAt(index);
  }

  submitForm(): void {
    this.attemptedSubmit = true;
    this.submittedData = null;
    if (this.employeeForm.invalid) {
      this.employeeForm.markAllAsTouched();
      return;
    }

    this.submittedData = this.employeeForm.getRawValue();
  }

  private createExperience() {
    return new FormGroup({
      company: new FormControl('', { nonNullable: true, validators: Validators.required }),
      designation: new FormControl('', { nonNullable: true, validators: Validators.required }),
      years: new FormControl<number | null>(null, [Validators.required, Validators.min(0)]),
      salary: new FormControl<number | null>(null, [Validators.required, Validators.min(0)]),
    });
  }
}
