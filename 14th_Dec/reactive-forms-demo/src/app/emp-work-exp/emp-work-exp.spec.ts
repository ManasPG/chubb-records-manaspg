import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EmpWorkExp } from './emp-work-exp';

describe('EmpWorkExp', () => {
  let component: EmpWorkExp;
  let fixture: ComponentFixture<EmpWorkExp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmpWorkExp],
    }).compileComponents();

    fixture = TestBed.createComponent(EmpWorkExp);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('updates company and experience totals when entries are added or removed', () => {
    const element = fixture.nativeElement as HTMLElement;
    component.experiences.at(0).controls.years.setValue(3);
    element.querySelector<HTMLButtonElement>('.add')!.click();
    component.experiences.at(1).controls.years.setValue(4);
    fixture.detectChanges();

    expect(element.querySelector('.totals')?.textContent).toContain('7 Years');
    expect(element.querySelectorAll('.experience-card').length).toBe(2);
    element.querySelector<HTMLButtonElement>('.remove')!.click();
    fixture.detectChanges();
    expect(element.querySelector('.totals')?.textContent).toContain('4 Years');
    expect(element.querySelector('.card-heading h3')?.textContent).toContain('Experience 1');
  });

  it('validates input and displays the submitted data locally', () => {
    const element = fixture.nativeElement as HTMLElement;
    const form = element.querySelector('form')!;
    form.dispatchEvent(new Event('submit'));
    fixture.detectChanges();
    expect(element.textContent).toContain('Employee name is required.');
    expect(element.querySelector('.submitted')).toBeNull();

    component.employeeForm.controls.name.setValue('Vikram Rao');
    component.employeeForm.controls.email.setValue('vikram@example.com');
    component.experiences.at(0).setValue({
      company: 'Infosys', designation: 'Software Engineer', years: 3, salary: -1,
    });
    form.dispatchEvent(new Event('submit'));
    fixture.detectChanges();
    expect(element.textContent).toContain('Enter a non-negative salary.');
    expect(element.querySelector('.submitted')).toBeNull();

    component.experiences.at(0).controls.salary.setValue(45000);
    form.dispatchEvent(new Event('submit'));
    fixture.detectChanges();
    expect(element.querySelector('.submitted')?.textContent).toContain('Infosys');
    expect(element.querySelector('.submitted')?.textContent).toContain('45000');
  });

  it('requires an experience before submission', () => {
    const element = fixture.nativeElement as HTMLElement;
    element.querySelector<HTMLButtonElement>('.remove')!.click();
    element.querySelector('form')!.dispatchEvent(new Event('submit'));
    fixture.detectChanges();
    expect(element.textContent).toContain('Add at least one experience.');
    expect(element.querySelector('.submitted')).toBeNull();
  });
});
