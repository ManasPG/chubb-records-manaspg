import { ComponentFixture, TestBed } from '@angular/core/testing';
import { App } from '../app';
import { ShoppingCart } from './shopping-cart';

describe('ShoppingCart', () => {
  let component: ShoppingCart;
  let fixture: ComponentFixture<ShoppingCart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShoppingCart],
    }).compileComponents();

    fixture = TestBed.createComponent(ShoppingCart);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('updates active subscribers and gives late subscribers the current count', () => {
    const element = fixture.nativeElement as HTMLElement;
    const add = element.querySelector<HTMLButtonElement>('.add')!;
    const subscriberButtons = element.querySelectorAll<HTMLButtonElement>('.subscriber button');

    add.click();
    add.click();
    subscriberButtons[0].click();
    fixture.detectChanges();
    expect(element.querySelectorAll('.subscriber-value')[0].textContent?.trim()).toBe('2');
    expect(element.querySelector('.console')?.textContent).toContain('Subscriber 1: 2');

    add.click();
    subscriberButtons[1].click();
    fixture.detectChanges();
    expect(element.querySelectorAll('.subscriber-value')[0].textContent?.trim()).toBe('3');
    expect(element.querySelectorAll('.subscriber-value')[1].textContent?.trim()).toBe('3');

    subscriberButtons[0].click();
    add.click();
    fixture.detectChanges();
    expect(element.querySelectorAll('.subscriber-value')[0].textContent?.trim()).toBe('—');
    expect(element.querySelector('.console')?.textContent).not.toContain('Subscriber 1: 4');
    expect(element.querySelector('.console')?.textContent).toContain('Subscriber 2: 4');
  });

  it('prevents negative counts and resets both subscriptions and output', () => {
    const element = fixture.nativeElement as HTMLElement;
    const remove = element.querySelector<HTMLButtonElement>('.remove')!;
    expect(remove.disabled).toBe(true);
    component.removeProduct();
    expect(component.cartCount).toBe(0);

    element.querySelector<HTMLButtonElement>('.add')!.click();
    element.querySelector<HTMLButtonElement>('.subscriber button')!.click();
    element.querySelector<HTMLButtonElement>('.reset')!.click();
    fixture.detectChanges();
    expect(component.cartCount).toBe(0);
    expect(element.querySelector('.subscriber p')?.textContent).toBe('Not subscribed');
    expect(element.querySelector('.console')?.textContent).toContain('No subscriber output yet.');
    expect(remove.disabled).toBe(true);
  });

  it('cleans up active subscriptions when destroyed', () => {
    component.toggleSubscription(component.subscribers[0]);
    const subscription = component.subscribers[0].subscription;
    fixture.destroy();
    expect(subscription?.closed).toBe(true);
  });
});

describe('App shopping cart', () => {
  it('renders the shopping cart component', async () => {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).querySelector('app-shopping-cart h1')?.textContent)
      .toContain('Shopping Cart');
  });
});
