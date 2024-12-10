import { HttpContextToken, HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from './auth.service';
import { switchMap } from 'rxjs/operators';

// Define IS_PUBLIC token to mark requests that should skip authentication
export const IS_PUBLIC = new HttpContextToken(() => false);

// Authorization header function
const addAuthorizationHeader = (req: HttpRequest<unknown>) => {
  const token = localStorage.getItem('access_token');
  return req.clone({
    headers: req.headers.set('Authorization', `Bearer ${token || ''}`)
  });
};

// Main HTTP interceptor function
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authSvc = inject(AuthService);

  // Skip interception if the request is marked as public
  if (req.context.get(IS_PUBLIC)) {
    return next(req);
  }

  // Check if the user is authenticated and handle accordingly
  if (authSvc.isAuthenticated()) {
    const authRequest = addAuthorizationHeader(req);
    return next(authRequest);
  } else {
    // If not authenticated, attempt to refresh the token
    return authSvc.refreshToken().pipe(
      switchMap(() => {
        const authRequest = addAuthorizationHeader(req);
        return next(authRequest);
      })
    );
  }
};
