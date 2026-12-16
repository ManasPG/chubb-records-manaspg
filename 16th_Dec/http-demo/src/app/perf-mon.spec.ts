import { HttpClient, HttpEventType, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { perfMonInterceptor } from './perf-mon';

describe('perfMonInterceptor', () => {
  let http: HttpClient;
  let requests: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(withInterceptors([perfMonInterceptor])), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpClient);
    requests = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    requests.verify();
    vi.restoreAllMocks();
  });

  it('logs the method, full URL and elapsed time only when the response arrives', () => {
    const now = vi.spyOn(Date, 'now').mockReturnValueOnce(1000).mockReturnValueOnce(1250);
    const log = vi.spyOn(console, 'log').mockImplementation(() => {});
    let response: unknown;
    http.get('/users?limit=1').subscribe((value) => response = value);
    const request = requests.expectOne('/users?limit=1');
    request.event({ type: HttpEventType.Sent });
    expect(log).not.toHaveBeenCalled();
    request.flush([{ id: 1 }]);
    expect(response).toEqual([{ id: 1 }]);
    expect(log).toHaveBeenCalledWith('GET /users?limit=1 completed in 250 ms');
    expect(now).toHaveBeenCalledTimes(2);
  });

  it('reports failed requests without swallowing the error', () => {
    const now = vi.spyOn(Date, 'now').mockReturnValue(1000);
    const log = vi.spyOn(console, 'log').mockImplementation(() => {});
    let status = 0;
    http.post('/users', {}).subscribe({ error: (error) => status = error.status });
    now.mockReturnValue(1180);
    requests.expectOne('/users').flush({}, { status: 500, statusText: 'Server Error' });
    expect(status).toBe(500);
    expect(log).toHaveBeenCalledWith('POST /users failed in 180 ms');
  });
});
