import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CricketScore } from './cricket-score';

describe('CricketScore', () => {
  let fixture: ComponentFixture<CricketScore>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [CricketScore] }).compileComponents();
    fixture = TestBed.createComponent(CricketScore);
    await fixture.whenStable();
    element = fixture.nativeElement as HTMLElement;
  });

  it('gives late subscribers the current score and updates both on later runs and reset', async () => {
    const buttons = element.querySelectorAll<HTMLButtonElement>('.run-buttons button');
    const subscribeButtons = element.querySelectorAll<HTMLButtonElement>('.subscriber button');
    const scores = element.querySelectorAll<HTMLElement>('.subscriber-score');

    subscribeButtons[0].click();
    buttons[0].click();
    buttons[1].click();
    await fixture.whenStable();
    expect(element.querySelector('.score')?.textContent?.trim()).toBe('5');
    expect(scores[0].textContent?.trim()).toBe('5');
    expect(scores[1].textContent?.trim()).toBe('—');

    subscribeButtons[1].click();
    await fixture.whenStable();
    expect(scores[1].textContent?.trim()).toBe('5');
    expect(subscribeButtons[1].disabled).toBe(true);

    buttons[2].click();
    await fixture.whenStable();
    expect(scores[0].textContent?.trim()).toBe('11');
    expect(scores[1].textContent?.trim()).toBe('11');

    element.querySelector<HTMLButtonElement>('.reset')!.click();
    await fixture.whenStable();
    expect(element.querySelector('.score')?.textContent?.trim()).toBe('0');
    expect(scores[0].textContent?.trim()).toBe('0');
    expect(scores[1].textContent?.trim()).toBe('0');
  });

  it('unsubscribes when the component is destroyed', () => {
    const component = fixture.componentInstance;
    component.subscribe(component.subscribers[0]);
    const subscription = component.subscribers[0].subscription;
    fixture.destroy();
    expect(subscription?.closed).toBe(true);
  });
});
