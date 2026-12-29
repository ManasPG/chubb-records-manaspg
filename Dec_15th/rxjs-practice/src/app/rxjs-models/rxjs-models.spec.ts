import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { RxjsDemo } from './rxjs-models';

describe('RxjsDemo', () => {
  let component: RxjsDemo;
  let fixture: ComponentFixture<RxjsDemo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RxjsDemo],
    }).compileComponents();

    fixture = TestBed.createComponent(RxjsDemo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('shows the current BehaviorSubject value to a late subscriber', () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => {});
    try {
      const element = fixture.nativeElement as HTMLElement;
      element.querySelector<HTMLButtonElement>('button')!.click();
      fixture.detectChanges();
      const lists = element.querySelectorAll('ul');
      expect(Array.from(lists[0].querySelectorAll('li'), (item) => item.textContent?.trim()))
        .toEqual(['0', '10', '20', '30', '40']);
      expect(Array.from(lists[1].querySelectorAll('li'), (item) => item.textContent?.trim()))
        .toEqual(['20', '30', '40']);

      element.querySelector<HTMLButtonElement>('button')!.click();
      fixture.detectChanges();
      expect(lists[0].querySelectorAll('li').length).toBe(5);
    } finally {
      log.mockRestore();
    }
  });
});
