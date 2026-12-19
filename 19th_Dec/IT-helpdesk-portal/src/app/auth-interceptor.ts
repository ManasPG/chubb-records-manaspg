import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (request, next) => {
  const token = localStorage.getItem('accessToken');
  if (token && request.url.startsWith('https://dummyjson.com/auth/')) {
    return next(request.clone({
      setHeaders: { Authorization: `Bearer ${token}` }
    }));
  }
  return next(request);
};
