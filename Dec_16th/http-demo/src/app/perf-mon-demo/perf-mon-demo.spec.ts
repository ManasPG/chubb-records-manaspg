import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { perfMonInterceptor } from '../perf-mon';
import { PerfMonDemo } from './perf-mon-demo';

describe('PerfMonDemo', () => {
  it('sends a request from the page and reports the result', async () => {
    await TestBed.configureTestingModule({
      imports: [PerfMonDemo],
      providers: [provideHttpClient(withInterceptors([perfMonInterceptor])), provideHttpClientTesting()],
    }).compileComponents();
    const log = vi.spyOn(console, 'log').mockImplementation(() => {});
    try {
      const fixture = TestBed.createComponent(PerfMonDemo);
      fixture.detectChanges();
      const element = fixture.nativeElement as HTMLElement;
      element.querySelector<HTMLButtonElement>('button')!.click();
      const request = TestBed.inject(HttpTestingController).expectOne('https://jsonplaceholder.typicode.com/users');
      expect(request.request.method).toBe('GET');
      request.flush([]);
      await fixture.whenStable();
      expect(element.textContent).toContain('Request completed');
      expect(log).toHaveBeenCalledWith(expect.stringMatching(/^GET https:\/\/jsonplaceholder\.typicode\.com\/users completed in \d+ ms$/));
      TestBed.inject(HttpTestingController).verify();
    } finally {
      log.mockRestore();
    }
  });
});
