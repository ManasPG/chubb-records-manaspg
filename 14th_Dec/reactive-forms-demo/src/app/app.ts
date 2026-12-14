import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ReactiveEmployee } from './reactive-employee/reactive-employee';
import { EmployeeSkills } from './employee-skills/employee-skills';
import { CustomerAddressMgmt } from './customer-address-mgmt/customer-address-mgmt';
import { PurchaseOrder } from './purchase-order/purchase-order';
import { EmpWorkExp } from './emp-work-exp/emp-work-exp';
import { AccountRegistration } from './account-registration/account-registration';

@Component({
  imports: [RouterOutlet,ReactiveEmployee,EmployeeSkills,CustomerAddressMgmt,PurchaseOrder,EmpWorkExp,AccountRegistration],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('reactive-forms-demo');
}
