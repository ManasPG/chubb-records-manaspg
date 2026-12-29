import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { Auth } from './auth';
import { Login } from './login/login';
import { Payroll } from './payroll/payroll';

describe('payroll authentication', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
  });

  it('redirects unauthenticated payroll requests to login, including after logout', async () => {
    const harness = await RouterTestingHarness.create();
    const auth = TestBed.inject(Auth);

    await harness.navigateByUrl('/payroll', Login);
    expect(TestBed.inject(Router).url).toBe('/login');

    auth.login('admin', '1234');
    await harness.navigateByUrl('/payroll', Payroll);

    auth.logout();
    await harness.navigateByUrl('/');
    await harness.navigateByUrl('/payroll', Login);
    expect(TestBed.inject(Router).url).toBe('/login');
  });

  it('stays on login for invalid credentials and opens payroll after successful login', async () => {
    const harness = await RouterTestingHarness.create();
    const login = await harness.navigateByUrl('/payroll', Login);
    const router = TestBed.inject(Router);

    login.login('admin', 'wrong');
    expect(login.errorMessage()).toBe('Invalid username or password');
    expect(router.url).toBe('/login');
    expect(TestBed.inject(Auth).isLoggedIn()).toBe(false);

    login.login('admin', '1234');
    await harness.fixture.whenStable();
    expect(router.url).toBe('/payroll');
    expect(TestBed.inject(Auth).isLoggedIn()).toBe(true);
  });
});
