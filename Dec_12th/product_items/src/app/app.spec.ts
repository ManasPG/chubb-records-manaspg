import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { App } from './app';
import { routes } from './app.routes';
import { ProductDetails } from './product-details/product-details';
import { ProductList } from './product-list/product-list';
import { ProductService } from './services/product.service';

describe('Product routing', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should render the product-list component through the root router outlet', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await TestBed.inject(Router).navigateByUrl('/');
    await fixture.whenStable();
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(TestBed.inject(Router).url).toBe('/products');
    expect(compiled.querySelector('app-product-list')).not.toBeNull();
    expect(compiled.querySelectorAll('tbody tr')).toHaveLength(5);
    expect(compiled.querySelector('tbody tr')?.textContent).toContain('₹55,000');
  });

  it('should use products supplied by the service', async () => {
    const service = TestBed.inject(ProductService);
    vi.spyOn(service, 'getProducts').mockReturnValue([
      { id: 200, name: 'Headphones', price: 3000 },
    ]);
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/products', ProductList);

    expect(harness.routeNativeElement?.querySelectorAll('tbody tr')).toHaveLength(1);
    expect(harness.routeNativeElement?.textContent).toContain('Headphones');
    expect(harness.routeNativeElement?.querySelector('a')?.getAttribute('href'))
      .toBe('/products/200');
  });

  it('should navigate from View Details to the selected product and back', async () => {
    const harness = await RouterTestingHarness.create('/products');
    const link = harness.routeNativeElement?.querySelector<HTMLAnchorElement>(
      '[aria-label="View details for Smartphone"]',
    );
    expect(link).not.toBeNull();
    link?.click();
    await harness.fixture.whenStable();
    harness.detectChanges();

    expect(TestBed.inject(Router).url).toBe('/products/102');
    expect(harness.routeNativeElement?.textContent).toContain('Smartphone');
    expect(harness.routeNativeElement?.textContent).toContain('₹25,000');

    harness.routeNativeElement?.querySelector<HTMLAnchorElement>('a')?.click();
    await harness.fixture.whenStable();
    harness.detectChanges();
    expect(TestBed.inject(Router).url).toBe('/products');
    expect(harness.routeNativeElement?.querySelectorAll('tbody tr')).toHaveLength(5);
  });

  it('should load details directly and react to changes in the route parameter', async () => {
    const harness = await RouterTestingHarness.create();
    const initial = await harness.navigateByUrl('/products/101', ProductDetails);
    expect(harness.routeNativeElement?.textContent).toContain('Laptop');

    const updated = await harness.navigateByUrl('/products/105', ProductDetails);
    expect(updated).toBe(initial);
    expect(harness.routeNativeElement?.textContent).toContain('Mouse');
    expect(harness.routeNativeElement?.textContent).not.toContain('Laptop');
  });

  it.each(['999', 'invalid'])('should show a not-found message for ID %s', async (id) => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(`/products/${id}`, ProductDetails);

    expect(harness.routeNativeElement?.textContent).toContain('Product not found');
    expect(harness.routeNativeElement?.querySelector('a')?.getAttribute('href'))
      .toBe('/products');
  });
});
