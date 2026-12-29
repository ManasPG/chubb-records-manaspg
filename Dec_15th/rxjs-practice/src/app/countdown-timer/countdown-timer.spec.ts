import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { CountdownTimer } from './countdown-timer';

describe('CountdownTimer', () => {
  let component: CountdownTimer;
  let fixture: ComponentFixture<CountdownTimer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CountdownTimer],
    }).compileComponents();

    fixture = TestBed.createComponent(CountdownTimer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('requires a positive whole number before starting', () => {
    component.start();
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Enter a positive whole number');
    for (const value of [0, -1, 1.5]) {
      component.duration.setValue(value);
      component.start();
      expect(component.status).toBe('Ready to start');
    }
  });

  it('updates the displayed time and stops at zero without manual change detection', async () => {
    const element = fixture.nativeElement as HTMLElement;
    const input = element.querySelector<HTMLInputElement>('#duration')!;
    input.value = '2';
    input.dispatchEvent(new Event('input'));
    element.querySelector<HTMLButtonElement>('.start')!.click();
    await fixture.whenStable();

    await new Promise((resolve) => setTimeout(resolve, 1100));
    await fixture.whenStable();
    expect(element.querySelector('.time')?.textContent).toBe('00:01');

    await new Promise((resolve) => setTimeout(resolve, 1100));
    await fixture.whenStable();
    expect(element.querySelector('.time')?.textContent).toBe('00:00');
    expect(element.querySelector('.status')?.textContent).toBe('Time is up!');
    expect(element.querySelector<HTMLButtonElement>('.stop')?.disabled).toBe(true);
  });

  it('counts down, pauses, resumes, finishes, and resets to the chosen duration', () => {
    vi.useFakeTimers();
    try {
      const element = fixture.nativeElement as HTMLElement;
      const input = element.querySelector<HTMLInputElement>('#duration')!;
      input.value = '62';
      input.dispatchEvent(new Event('input'));
      fixture.detectChanges();
      expect(element.querySelector('.time')?.textContent).toBe('01:02');

      component.start();
      component.start();
      vi.advanceTimersByTime(2000);
      expect(component.displayTime).toBe('01:00');
      component.stop();
      vi.advanceTimersByTime(3000);
      expect(component.remaining).toBe(60);

      component.start();
      vi.advanceTimersByTime(60000);
      expect(component.displayTime).toBe('00:00');
      expect(component.status).toBe('Time is up!');
      vi.advanceTimersByTime(2000);
      expect(component.remaining).toBe(0);

      component.start();
      vi.advanceTimersByTime(1000);
      component.reset();
      vi.advanceTimersByTime(2000);
      expect(component.displayTime).toBe('01:02');
      expect(component.status).toBe('Ready to start');
    } finally {
      vi.useRealTimers();
    }
  });

  it('cancels the timer on destruction', () => {
    vi.useFakeTimers();
    try {
      component.duration.setValue(5);
      component.start();
      fixture.destroy();
      vi.advanceTimersByTime(2000);
      expect(component.remaining).toBe(5);
    } finally {
      vi.useRealTimers();
    }
  });
});
