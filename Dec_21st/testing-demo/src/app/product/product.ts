import { DecimalPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Discount } from '../discount';

@Component({
  selector: 'app-product',
  imports: [DecimalPipe],
  templateUrl: './product.html',
  styleUrl: './product.css'
})
export class Product {
  readonly price = 2000;
  finalPrice: number | null = null;
  private readonly discount = inject(Discount);

  calculateFinalPrice(): void {
    const discountPercentage = this.discount.getDiscountPercentage();
    this.finalPrice = this.price * (1 - discountPercentage / 100);
  }
}
