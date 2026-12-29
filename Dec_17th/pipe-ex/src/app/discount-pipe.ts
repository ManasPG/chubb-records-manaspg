import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'discount',
})
export class DiscountPipe implements PipeTransform {
  transform(value: unknown, discountPercentage: number = 10): number {
    const price = typeof value === 'number' ? value : Number(value);
    const discount =
      typeof discountPercentage === 'number' && Number.isFinite(discountPercentage)
        ? discountPercentage
        : 10;

    if (!Number.isFinite(price) || price < 0 || discount < 0 || discount > 100) {
      return Number.isFinite(price) ? price : 0;
    }

    return Math.round((price * (100 - discount)) / 100);
  }
}
