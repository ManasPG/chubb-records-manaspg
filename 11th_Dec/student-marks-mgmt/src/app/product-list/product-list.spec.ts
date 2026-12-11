import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductList } from './product-list';

describe('ProductList', () => {
  let component: ProductList;
  let fixture: ComponentFixture<ProductList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductList],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render all sample products with stock statuses', () => {
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelectorAll('tbody tr')).toHaveLength(5);
    expect(element.textContent).toContain('Laptop');
    expect(element.textContent).toContain('In Stock');
    expect(element.textContent).toContain('Low Stock');
    expect(element.textContent).toContain('Out of Stock');
    expect(element.querySelector('tbody tr td')?.textContent?.trim()).toBe('1');
  });

  it('should hide and show products, delete one, and clear the list', () => {
    const element = fixture.nativeElement as HTMLElement;

    element.querySelector<HTMLButtonElement>('.button-primary')?.click();
    fixture.detectChanges();
    expect(element.textContent).toContain('Product list is hidden.');

    element.querySelector<HTMLButtonElement>('.button-primary')?.click();
    fixture.detectChanges();
    element.querySelector<HTMLButtonElement>('[aria-label="Delete Laptop"]')?.click();
    fixture.detectChanges();
    expect(element.textContent).not.toContain('Laptop');
    expect(element.querySelectorAll('tbody tr')).toHaveLength(4);

    element.querySelector<HTMLButtonElement>('.toolbar .button:not(.button-primary)')?.click();
    fixture.detectChanges();
    expect(element.textContent).toContain('No products available');
  });

  it('should switch category information', () => {
    const element = fixture.nativeElement as HTMLElement;

    element.querySelectorAll<HTMLButtonElement>('.category-buttons button')[1].click();
    fixture.detectChanges();
    expect(element.textContent).toContain('Accessories include useful add-ons');

    element.querySelectorAll<HTMLButtonElement>('.category-buttons button')[2].click();
    fixture.detectChanges();
    expect(element.textContent).toContain('Furniture includes desks');
  });
});
