import { Component } from '@angular/core';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-customer-address-mgmt',
  imports: [ReactiveFormsModule],
  templateUrl: './customer-address-mgmt.html',
  styleUrl: './customer-address-mgmt.css',
})
export class CustomerAddressMgmt {
  readonly maxAddresses = 5;

  customerForm = new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: Validators.required }),
    mobile: new FormControl('', { nonNullable: true, validators: Validators.required }),
    addresses: new FormArray<FormControl<string>>([this.createAddress()], Validators.required),
  });

  submittedCustomer: { name: string; mobile: string; addresses: string[] } | null = null;
  attemptedSubmit = false;

  get addresses() {
    return this.customerForm.controls.addresses;
  }

  addAddress(): void {
    if (this.addresses.length < this.maxAddresses) {
      this.addresses.push(this.createAddress());
    }
  }

  removeAddress(index: number): void {
    this.addresses.removeAt(index);
  }

  clearAddresses(): void {
    this.addresses.clear();
  }

  submitForm(): void {
    this.attemptedSubmit = true;
    if (this.customerForm.invalid) {
      this.customerForm.markAllAsTouched();
      return;
    }

    this.submittedCustomer = this.customerForm.getRawValue();
  }

  resetForm(): void {
    this.addresses.clear();
    this.addresses.push(this.createAddress());
    this.customerForm.reset();
    this.attemptedSubmit = false;
    this.submittedCustomer = null;
  }

  private createAddress(): FormControl<string> {
    return new FormControl('', { nonNullable: true, validators: Validators.required });
  }
}
