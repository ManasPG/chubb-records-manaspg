import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CustomerAddressMgmt } from './customer-address-mgmt';

describe('CustomerAddressMgmt', () => {
  let component: CustomerAddressMgmt;
  let fixture: ComponentFixture<CustomerAddressMgmt>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomerAddressMgmt],
    }).compileComponents();

    fixture = TestBed.createComponent(CustomerAddressMgmt);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('adds and removes addresses, enforces the limit, and clears the list', () => {
    const element = fixture.nativeElement as HTMLElement;
    const add = element.querySelector<HTMLButtonElement>('.actions .secondary')!;
    const clear = element.querySelector<HTMLButtonElement>('.actions .remove')!;

    for (let i = 0; i < 5; i++) {
      add.click();
      fixture.detectChanges();
    }
    expect(component.addresses.length).toBe(5);
    expect(add.disabled).toBe(true);

    element.querySelector<HTMLButtonElement>('.address-card .remove')!.click();
    fixture.detectChanges();
    expect(component.addresses.length).toBe(4);
    expect(add.disabled).toBe(false);
    expect(element.querySelector('.address-heading label')?.textContent).toContain('Address 1');

    clear.click();
    fixture.detectChanges();
    expect(component.addresses.length).toBe(0);
    expect(element.textContent).toContain('No addresses added.');
  });

  it('validates, submits the entered data and resets the entire form', () => {
    const element = fixture.nativeElement as HTMLElement;
    const form = element.querySelector('form')!;
    component.clearAddresses();
    form.dispatchEvent(new Event('submit'));
    fixture.detectChanges();
    expect(element.textContent).toContain('Add at least one address.');
    expect(element.textContent).toContain('Customer name is required.');
    expect(component.submittedCustomer).toBeNull();

    component.addAddress();
    component.customerForm.controls.name.setValue('Kiran');
    component.customerForm.controls.mobile.setValue('9876543210');
    component.addresses.at(0).setValue('Koramangala, Bangalore');
    form.dispatchEvent(new Event('submit'));
    fixture.detectChanges();
    expect(element.querySelector('.submitted')?.textContent).toContain('Koramangala, Bangalore');

    element.querySelector<HTMLButtonElement>('.form-actions .secondary')!.click();
    fixture.detectChanges();
    expect(component.customerForm.getRawValue()).toEqual({ name: '', mobile: '', addresses: [''] });
    expect(element.querySelector('.submitted')).toBeNull();
    expect(element.querySelector('.error')).toBeNull();
  });
});
