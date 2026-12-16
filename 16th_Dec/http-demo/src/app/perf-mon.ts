import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { tap } from 'rxjs';

export const perfMonInterceptor: HttpInterceptorFn = (request, next) => {
  const start = Date.now();

  return next(request).pipe(
    tap({
      next: (event) => {
        if (event instanceof HttpResponse) {
          console.log(`${request.method} ${request.urlWithParams} completed in ${Date.now() - start} ms`);
        }
      },
      error: () => {
        console.log(`${request.method} ${request.urlWithParams} failed in ${Date.now() - start} ms`);
      },
    }),
  );
};
