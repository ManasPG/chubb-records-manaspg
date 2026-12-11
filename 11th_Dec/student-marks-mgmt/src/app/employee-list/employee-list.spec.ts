import { TestBed } from '@angular/core/testing';
import { EmployeeList } from './employee-list';

describe('EmployeeList', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeeList]
    }).compileComponents();
  });

  it('should render the employees and salary categories', async () => {
    const fixture = TestBed.createComponent(EmployeeList);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelectorAll('tbody tr')).toHaveLength(5);
    expect(element.textContent).toContain('Senior');
    expect(element.textContent).toContain('Mid-Level');
    expect(element.textContent).toContain('Junior');
  });

  it('should toggle visibility, delete employees, and show the empty state', async () => {
    const fixture = TestBed.createComponent(EmployeeList);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;

    element.querySelector<HTMLButtonElement>('.button-primary')?.click();
    fixture.detectChanges();
    expect(element.textContent).toContain('Employee list is hidden.');

    element.querySelector<HTMLButtonElement>('.button-primary')?.click();
    fixture.detectChanges();
    element.querySelector<HTMLButtonElement>('[aria-label="Delete Rahul"]')?.click();
    fixture.detectChanges();
    expect(element.textContent).not.toContain('Rahul');

    element.querySelector<HTMLButtonElement>('.button:not(.button-primary)')?.click();
    fixture.detectChanges();
    expect(element.textContent).toContain('No employees available');
  });

  it('should display the selected department information', async () => {
    const fixture = TestBed.createComponent(EmployeeList);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;

    element.querySelectorAll<HTMLButtonElement>('.department-buttons button')[1].click();
    fixture.detectChanges();
    expect(element.textContent).toContain('Human Resources Department');

    element.querySelectorAll<HTMLButtonElement>('.department-buttons button')[4].click();
    fixture.detectChanges();
    expect(element.textContent).toContain('Other Department');
  });
});