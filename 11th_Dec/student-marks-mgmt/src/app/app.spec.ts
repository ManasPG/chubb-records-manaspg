import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should show the student marks summary', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Manas PG');
    expect(compiled.textContent).toContain('240 / 300');
    expect(compiled.textContent).toContain('80.00%');
    expect(compiled.textContent).toContain('PASS');
  });

  it('should update the summary when marks change and reset marks', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    compiled.querySelector<HTMLButtonElement>('[aria-label="Increase Mathematics marks"]')?.click();
    fixture.detectChanges();
    expect(compiled.textContent).toContain('241 / 300');

    compiled.querySelector<HTMLButtonElement>('.reset-button')?.click();
    fixture.detectChanges();
    expect(compiled.textContent).toContain('240 / 300');
  });
});
