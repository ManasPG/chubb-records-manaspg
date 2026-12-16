import { HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {

  console.log('Entered Error Interceptor');

  return next(req).pipe(

    catchError(err => {

      console.log('Error Interceptor caught an error');

      console.log('HTTP Status:', err.status);

      console.log('Error Message:', err.message);

      return throwError(() => err);

    })

  );

};