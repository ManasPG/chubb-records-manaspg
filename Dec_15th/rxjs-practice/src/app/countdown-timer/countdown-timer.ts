import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { interval, Subscription, take } from 'rxjs';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-countdown-timer',
  styleUrl: './countdown-timer.css',
  templateUrl: './countdown-timer.html',
})
export class CountdownTimer {
  readonly duration = new FormControl<number | null>(null, [
    Validators.required,
    Validators.min(1),
    (control) => Number.isSafeInteger(control.value) ? null : { wholeSeconds: true },
  ]);
  remaining = 0;
  status: 'Ready to start' | 'Running' | 'Paused' | 'Time is up!' = 'Ready to start';
  attemptedStart = false;
  private readonly changeDetector = inject(ChangeDetectorRef);
  private timerSubscription?: Subscription;

  constructor() {
    this.duration.valueChanges.pipe(takeUntilDestroyed()).subscribe((value) => {
      this.timerSubscription?.unsubscribe();
      this.timerSubscription = undefined;
      this.remaining = this.duration.valid && value !== null ? value : 0;
      this.status = 'Ready to start';
      this.attemptedStart = false;
    });
  }

  get displayTime(): string {
    const minutes = Math.floor(this.remaining / 60).toString().padStart(2, '0');
    const seconds = (this.remaining % 60).toString().padStart(2, '0');
    return `${minutes}:${seconds}`;
  }

  start(): void {
    if (this.status === 'Running') {
      return;
    }

    this.attemptedStart = true;
    if (this.duration.invalid || this.duration.value === null) {
      this.duration.markAsTouched();
      return;
    }
    if (this.remaining === 0) {
      this.remaining = this.duration.value;
    }

    this.status = 'Running';
    this.timerSubscription = interval(1000).pipe(take(this.remaining)).subscribe({
      next: () => {
        this.remaining--;
        this.changeDetector.markForCheck();
      },
      complete: () => {
        this.status = 'Time is up!';
        this.timerSubscription = undefined;
        this.changeDetector.markForCheck();
      },
    });
  }

  stop(): void {
    if (this.status === 'Running') {
      this.timerSubscription?.unsubscribe();
      this.timerSubscription = undefined;
      this.status = 'Paused';
    }
  }

  reset(): void {
    this.timerSubscription?.unsubscribe();
    this.timerSubscription = undefined;
    this.remaining = this.duration.valid && this.duration.value !== null ? this.duration.value : 0;
    this.status = 'Ready to start';
  }

  ngOnDestroy(): void {
    this.timerSubscription?.unsubscribe();
  }
}
