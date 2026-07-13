import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export interface ApiError {
  status: number;
  message: string;
  fieldErrors?: Record<string, string>;
}

/**
 * Normalizes backend error payloads (see GlobalExceptionHandler in each
 * microservice) into a consistent shape so presentational components can
 * render field errors without knowing about HttpErrorResponse internals.
 */
export const errorInterceptor: HttpInterceptorFn = (req, next) =>
  next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      const apiError: ApiError = {
        status: error.status,
        message:
          error.error?.message ??
          'Something went wrong. Please try again, or reach us directly by phone.',
        fieldErrors: error.error?.fieldErrors,
      };
      return throwError(() => apiError);
    })
  );
