import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { Temperature } from './temperature';

describe('Temperature Component', () => {
  let component: Temperature;
  let fixture: ComponentFixture<Temperature>;
  let element: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [Temperature] });
    fixture = TestBed.createComponent(Temperature);
    component = fixture.componentInstance;
    element = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
  });

  it('creates the component', () => {
    expect(component).toBeTruthy();
  });

  it('starts at 24 degrees', () => {
    expect(component.temperature()).toBe(24);
    expect(element.querySelector('#temperature')?.textContent?.trim()).toBe('24°C');
  });

  it('increases the temperature by one degree', () => {
    component.increase();
    expect(component.temperature()).toBe(25);
  });

  it('decreases the temperature by one degree', () => {
    component.decrease();
    expect(component.temperature()).toBe(23);
  });

  it('resets the temperature after increasing twice', () => {
    component.increase();
    component.increase();
    component.reset();
    expect(component.temperature()).toBe(24);
  });

  it('does not increase above 30 degrees', () => {
    for (let i = 0; i < 7; i++) {
      component.increase();
    }
    expect(component.temperature()).toBe(30);
  });

  it('does not decrease below 16 degrees', () => {
    for (let i = 0; i < 9; i++) {
      component.decrease();
    }
    expect(component.temperature()).toBe(16);
  });

  it('displays 25 degrees when Increase is clicked', () => {
    element.querySelector<HTMLButtonElement>('#increase')!.click();
    fixture.detectChanges();
    expect(element.querySelector('#temperature')?.textContent?.trim()).toBe('25°C');
  });

  it('displays 23 degrees when Decrease is clicked', () => {
    element.querySelector<HTMLButtonElement>('#decrease')!.click();
    fixture.detectChanges();
    expect(element.querySelector('#temperature')?.textContent?.trim()).toBe('23°C');
  });

  it('displays 24 degrees when Reset is clicked after increasing', () => {
    element.querySelector<HTMLButtonElement>('#increase')!.click();
    element.querySelector<HTMLButtonElement>('#reset')!.click();
    fixture.detectChanges();
    expect(element.querySelector('#temperature')?.textContent?.trim()).toBe('24°C');
  });
});
