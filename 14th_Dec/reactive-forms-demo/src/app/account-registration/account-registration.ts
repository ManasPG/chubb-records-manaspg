import { Component } from '@angular/core';

import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators,
  AbstractControl,
  ValidationErrors,
} from '@angular/forms';

@Component({
  selector: 'app-account-registration',
  imports: [ReactiveFormsModule],
  templateUrl: './account-registration.html',
  styleUrl: './account-registration.css',
})
export class AccountRegistration {
  registrationForm = new FormGroup(
    {
      username: new FormControl('', [Validators.required, this.noSpaces]),

      mobileNumber: new FormControl('', [Validators.required, this.mobileNumberRules]),

      password: new FormControl('', [Validators.required, Validators.minLength(6)]),

      confirmPassword: new FormControl('', [Validators.required]),
    },
    {
      validators: this.passwordMatch,
    },
  );

  noSpaces(control: AbstractControl): ValidationErrors | null {
    if (control.value?.includes(' ')) {
      // null.includes(' ') will throw an error if control.value is null or undefined, so we use optional chaining (?.) to safely check for spaces
      return { spacesNotAllowed: true };
    }

    return null;
  }

  mobileNumberRules(control: AbstractControl): ValidationErrors | null {
    const mobileValue: string = control.value ?? '';

    // An empty value is handled by Validators.required, so skip it here
    if (mobileValue === '') {
      return null;
    }

    const mobileErrors: ValidationErrors = {};

    if (!/^[0-9]{10}$/.test(mobileValue)) {
      mobileErrors['invalidLength'] = true;
    }

    if (mobileValue.startsWith('0')) {
      mobileErrors['startsWithZero'] = true;
    }

    return Object.keys(mobileErrors).length > 0 ? mobileErrors : null;
  }

  passwordMatch(control: AbstractControl): ValidationErrors | null {
    let password = control.get('password')?.value;

    let confirmPassword = control.get('confirmPassword')?.value;

    if (password !== confirmPassword) {
      return { passwordMismatch: true };
    }

    return null;
  }

  register() {
    if (this.registrationForm.valid) {
      console.log('Registration Successful');
    }
  }
}
