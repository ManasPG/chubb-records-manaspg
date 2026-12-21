import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { App } from './app';

describe('App', () => {
  it('renders the product and calculates the real service discount', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;

    element.querySelector<HTMLButtonElement>('app-product button')!.click();
    fixture.detectChanges();

    expect(element.querySelector('app-product')?.textContent).toContain('Final price: ₹1,800');
  });
});
