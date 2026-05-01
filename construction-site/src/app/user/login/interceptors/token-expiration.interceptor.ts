// import { Injectable } from '@angular/core';
// import {
//   HttpInterceptor,
//   HttpRequest,
//   HttpHandler,
//   HttpEvent,
//   HttpErrorResponse
// } from '@angular/common/http';
// import { Observable, throwError } from 'rxjs';
// import { catchError } from 'rxjs/operators';
// import { Router } from '@angular/router';
// import { LoginService } from '../login.service';
//
// @Injectable()
// export class TokenExpirationInterceptor implements HttpInterceptor {
//
//   constructor(
//     private loginService: LoginService,
//     private router: Router
//   ) {}
//
//   intercept(
//     req: HttpRequest<any>,
//     next: HttpHandler
//   ): Observable<HttpEvent<any>> {
//
//     // Optional: attach token to every request
//     const token: string | null = this.loginService.token;
//
//     const authReq: HttpRequest<any> = token
//       ? req.clone({
//         setHeaders: {
//           Authorization: `Bearer ${token}`
//         }
//       })
//       : req;
//
//     return next.handle(authReq).pipe(
//       catchError((error: HttpErrorResponse) => {
//
//         // Typical statuses for expired/invalid JWT:
//         // 401 Unauthorized
//         // 403 Forbidden
//         if (error.status === 401 || error.status === 403) {
//           this.loginService.logout();
//
//           // Prevent redirect loop
//           if (this.router.url !== '/login') {
//             this.router.navigate(['/login']);
//           }
//         }
//
//         return throwError(() => error);
//       })
//     );
//   }
// }

import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { LoginService } from '../login.service';

export const TokenExpirationInterceptor: HttpInterceptorFn = (req, next) => {
  const loginService: LoginService = inject(LoginService);
  const router: Router = inject(Router);

  const token: string | null = loginService.token;

  const authReq = token
    ? req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    })
    : req;

  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401 || error.status === 403) {
        loginService.logout();

        if (router.url !== '/login') {
          router.navigate(['/login']);
        }
      }

      return throwError(() => error);
    })
  );
};

