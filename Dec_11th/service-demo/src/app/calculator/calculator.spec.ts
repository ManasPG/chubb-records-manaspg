import { TestBed } from '@angular/core/testing';
import { CalculatorComponent } from './calculator.component';
import { CalculatorService } from './calculator.service';

describe('Calculator', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CalculatorComponent]
    }).compileComponents();
  });

  it('calls the service and displays each operation result on click', async () => {
    const fixture = TestBed.createComponent(CalculatorComponent);
    const service = TestBed.inject(CalculatorService);
    const addSpy = vi.spyOn(service, 'add');
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const buttons = element.querySelectorAll<HTMLButtonElement>('button');

    for (const [index, expected] of [7, -1, 12, 0.75].entries()) {
      buttons[index].click();
      fixture.detectChanges();
      expect(element.querySelector('.result')?.textContent).toContain(String(expected));
    }

    expect(addSpy).toHaveBeenCalledWith(3, 4);
  });

  it('rejects division by zero', () => {
    const service = TestBed.inject(CalculatorService);
    expect(() => service.divide(3, 0)).toThrow('Cannot divide by zero.');
  });
});
