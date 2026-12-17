import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { GradePipe } from './grade-pipe';
import { FileSizePipe } from './file-size-pipe';
import { DiscountPipe } from './discount-pipe';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])],
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render navigation', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('nav')?.textContent).toContain('Policies');
  });
});

describe('custom pipes', () => {
  it('returns employee grades', () => {
    const pipe = new GradePipe();
    expect(pipe.transform(95)).toBe('Excellent');
    expect(pipe.transform(85)).toBe('Very Good');
    expect(pipe.transform(-1)).toBe('Invalid Score');
  });

  it('formats file sizes', () => {
    const pipe = new FileSizePipe();
    expect(pipe.transform(500)).toBe('500 B');
    expect(pipe.transform(2048)).toBe('2.00 KB');
    expect(pipe.transform(1048576)).toBe('1.00 MB');
  });

  it('calculates discounted prices', () => {
    const pipe = new DiscountPipe();
    expect(pipe.transform(5000, 20)).toBe(4000);
    expect(pipe.transform(1000)).toBe(900);
  });
});
