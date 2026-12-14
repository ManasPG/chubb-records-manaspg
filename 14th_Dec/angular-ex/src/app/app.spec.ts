import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the control flow exercises', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain(
      'Angular Control Flow Exercises',
    );
    expect(compiled.textContent).toContain('Student Grades');
    expect(compiled.textContent).toContain('Product Stock Status');
    expect(compiled.textContent).toContain('Day of the Week');
    expect(compiled.textContent).toContain('City Management');
  });
});
