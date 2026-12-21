import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-temperature',
  templateUrl: './temperature.html',
  styleUrl: './temperature.css'
})
export class Temperature {
  readonly temperature = signal(24);

  increase(): void {
    this.temperature.update(value => Math.min(value + 1, 30));
  }

  decrease(): void {
    this.temperature.update(value => Math.max(value - 1, 16));
  }

  reset(): void {
    this.temperature.set(24);
  }
}
