import { Component, inject } from '@angular/core';
import { CalculatorService } from './calculator.service';

@Component({
  selector: 'app-calculator',
  templateUrl: './calculator.component.html',
  styleUrl: './calculator.component.css'
})
export class CalculatorComponent {
  private readonly calculatorService = inject(CalculatorService);

  readonly firstNumber = 3;
  readonly secondNumber = 4;
  result: number | null = null;

  add(): void {
    this.result = this.calculatorService.add(this.firstNumber, this.secondNumber);
  }

  subtract(): void {
    this.result = this.calculatorService.subtract(this.firstNumber, this.secondNumber);
  }

  multiply(): void {
    this.result = this.calculatorService.multiply(this.firstNumber, this.secondNumber);
  }

  divide(): void {
    this.result = this.calculatorService.divide(this.firstNumber, this.secondNumber);
  }
}
