import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { Auth } from './auth';

describe('Learning Portal', () => {
  let fixture: ComponentFixture<App>;
  let router: Router;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
    fixture = TestBed.createComponent(App);
    element = fixture.nativeElement;
    router = TestBed.inject(Router);
    await navigate('/');
  });

  async function navigate(url: string) {
    await router.navigateByUrl(url);
    await fixture.whenStable();
  }

  function find<T extends HTMLElement>(selector: string): T {
    const target = element.querySelector<T>(selector);
    if (!target) {
      throw new Error(`Missing element: ${selector}`);
    }
    return target;
  }

  async function click(selector: string) {
    find(selector).click();
    await fixture.whenStable();
  }

  async function submitLogin(username: string, password: string) {
    for (const [id, value] of [
      ['username', username],
      ['password', password],
    ]) {
      const input = find<HTMLInputElement>(`#${id}`);
      input.value = value;
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }
    await fixture.whenStable();
    find('form').dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    await fixture.whenStable();
  }

  function displayedIds() {
    return Array.from(element.querySelectorAll('tbody tr'), (row) =>
      row.firstElementChild?.textContent?.trim(),
    );
  }

  it('opens the public course catalog from Browse courses with all screenshot data', async () => {
    expect(find('h1').textContent).toBe('Learning Portal');
    expect(element.textContent).toContain('Not logged in');
    await click('main a');

    expect(router.url).toBe('/courses');
    expect(find('code').textContent).toBe('/courses');
    expect(displayedIds()).toEqual(['101', '102', '103', '104', '105', '106']);
    const cells = Array.from(element.querySelectorAll('tbody tr'), (row) =>
      Array.from(row.querySelectorAll('td'), (cell) => cell.textContent.trim()).slice(0, 5),
    );
    expect(cells).toEqual([
      ['101', 'Angular Fundamentals', 'Development', '40 hours', '\u20b95,000'],
      ['102', 'Azure Fundamentals', 'Cloud', '24 hours', '\u20b94,000'],
      ['103', 'Python Programming', 'Development', '30 hours', '\u20b93,500'],
      ['104', 'AWS Fundamentals', 'Cloud', '25 hours', '\u20b94,500'],
      ['105', 'SQL Fundamentals', 'Database', '20 hours', '\u20b93,000'],
      ['106', 'MongoDB', 'Database', '15 hours', '\u20b92,500'],
    ]);
  });

  it.each([
    ['Development', ['101', '103']],
    ['Cloud', ['102', '104']],
    ['Database', ['105', '106']],
  ])(
    'filters %s through query-parameter links and clears the filter with All',
    async (category, ids) => {
      await navigate('/courses');
      await click(`a[href="/courses?category=${category}"]`);

      expect(router.url).toBe(`/courses?category=${category}`);
      expect(find('code').textContent).toBe(router.url);
      expect(element.textContent).toContain(`Selected category: ${category}`);
      expect(displayedIds()).toEqual(ids);

      await click('nav[aria-label="Course categories"] a');
      expect(router.url).toBe('/courses');
      expect(element.querySelectorAll('tbody tr')).toHaveLength(6);
    },
  );

  it('honors deep-linked filters and keeps the category when returning from course details', async () => {
    await navigate('/courses?category=Cloud');
    expect(displayedIds()).toEqual(['102', '104']);
    await click('tbody a');

    expect(router.url).toBe('/courses/102?category=Cloud');
    expect(find('h3').textContent).toBe('Azure Fundamentals');
    expect(element.textContent).toContain('24 hours');

    await click('main a');
    expect(router.url).toBe('/courses?category=Cloud');
    expect(displayedIds()).toEqual(['102', '104']);

    await navigate('/courses/101');
    expect(find('h3').textContent).toBe('Angular Fundamentals');
    await navigate('/courses/106');
    expect(find('h3').textContent).toBe('MongoDB');
  });

  it.each(['/dashboard', '/dashboard/profile', '/dashboard/progress'])(
    'redirects an unauthenticated direct request for %s to login',
    async (url) => {
      await navigate(url);
      expect(router.url).toBe('/login');
      expect(find('h2').textContent).toBe('Login');
      expect(element.textContent).toContain('Please login to access your dashboard.');
      expect(element.textContent).not.toContain('My Dashboard');
      expect(element.textContent).not.toContain('Emily Johnson');
    },
  );

  it('rejects empty and invalid credentials without granting dashboard access', async () => {
    await navigate('/login');
    await submitLogin('', '');
    expect(find('[role="alert"]').textContent).toBe('Enter your username and password.');

    await submitLogin('emilys', 'wrong');
    expect(find('[role="alert"]').textContent).toBe('Invalid username or password.');
    expect(router.url).toBe('/login');
    expect(TestBed.inject(Auth).isLoggedIn()).toBe(false);
    await navigate('/dashboard');
    expect(router.url).toBe('/login');
  });

  it('logs in, renders nested profile and progress pages, then protects the dashboard after logout', async () => {
    await navigate('/login');
    await submitLogin('emilys', 'emilyspass');

    expect(router.url).toBe('/dashboard/profile');
    expect(find('h2').textContent).toBe('My Dashboard');
    expect(find('h3').textContent).toBe('Profile');
    expect(element.textContent).toContain('Name: Emily Johnson');
    expect(element.textContent).toContain('Username: emilys');
    expect(element.textContent).toContain('Email: emily.johnson@x.dummyjson.com');
    expect(element.textContent).not.toContain('Not logged in');
    expect(find('code').textContent).toBe('/dashboard/profile');

    await click('a[href="/dashboard/progress"]');
    expect(router.url).toBe('/dashboard/progress');
    expect(find('h2').textContent).toBe('My Dashboard');
    expect(find('h3').textContent).toBe('Progress');
    await click('a[href="/dashboard/profile"]');
    expect(find('h3').textContent).toBe('Profile');

    await click('header button');
    expect(router.url).toBe('/login');
    expect(TestBed.inject(Auth).user()).toBeNull();
    expect(element.textContent).toContain('Not logged in');
    expect(element.textContent).not.toContain('Emily Johnson');
    await navigate('/dashboard/progress');
    expect(router.url).toBe('/login');
  });

  it('handles unknown categories, course IDs and routes explicitly', async () => {
    await navigate('/courses?category=Unknown');
    expect(element.textContent).toContain('No courses found for this category.');
    await navigate('/courses/999');
    expect(find('h2').textContent).toBe('Course not found');
    await navigate('/missing');
    expect(find('h2').textContent).toBe('Page not found');
  });
});
