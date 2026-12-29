import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Discount } from '../discount';
import { Product } from './product';

describe('Product component with a mock discount service', () => {
  let component: Product;
  let fixture: ComponentFixture<Product>;
  let discount: { getDiscountPercentage: ReturnType<typeof vi.fn<() => number>> };

  beforeEach(() => {
    discount = { getDiscountPercentage: vi.fn<() => number>() };
    TestBed.configureTestingModule({
      imports: [Product],
      providers: [{ provide: Discount, useValue: discount }]
    });
    fixture = TestBed.createComponent(Product);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it.each([
    [10, 1800],
    [25, 1500],
    [0, 2000],
    [50, 1000],
    [100, 0]
  ])('calculates the final price for a %s%% discount', (percentage, expected) => {
    discount.getDiscountPercentage.mockReturnValue(percentage);

    component.calculateFinalPrice();

    expect(discount.getDiscountPercentage).toHaveBeenCalledOnce();
    expect(component.finalPrice).toBe(expected);
  });

  it('calculates and displays the price when the button is clicked', () => {
    discount.getDiscountPercentage.mockReturnValue(25);
    const element = fixture.nativeElement as HTMLElement;

    element.querySelector('button')!.click();
    fixture.detectChanges();

    expect(element.textContent).toContain('Final price: ₹1,500');
  });
});
