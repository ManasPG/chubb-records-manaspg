import { HttpClient } from '@angular/common/http';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize, Observable } from 'rxjs';

@Component({
  selector: 'app-perf-mon-demo',
  templateUrl: './perf-mon-demo.html',
  styleUrl: './perf-mon-demo.css',
})
export class PerfMonDemo {
  private readonly http = inject(HttpClient);
  private readonly destroyRef = inject(DestroyRef);
  private readonly usersUrl = 'https://jsonplaceholder.typicode.com/users';

  readonly busy = signal(false);
  readonly message = signal('');
  readonly error = signal('');

  getUsers(): void {
    this.send(this.http.get(this.usersUrl));
  }

  getUser(): void {
    this.send(this.http.get(`${this.usersUrl}/1`));
  }

  createUser(): void {
    this.send(this.http.post(this.usersUrl, { name: 'Demo User' }));
  }

  private send(request: Observable<unknown>): void {
    if (this.busy()) return;

    this.busy.set(true);
    this.message.set('');
    this.error.set('');
    request.pipe(
      takeUntilDestroyed(this.destroyRef),
      finalize(() => this.busy.set(false)),
    ).subscribe({
      next: () => this.message.set('Request completed. Check the browser console for its execution time.'),
      error: () => this.error.set('Request failed. Check your connection and the browser console.'),
    });
  }
}
