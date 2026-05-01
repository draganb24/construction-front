import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection
} from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { HttpHandlerFn, HttpRequest, provideHttpClient, withInterceptors } from '@angular/common/http';
import { environment } from '../environments/environment';
import { provideNativeDateAdapter } from '@angular/material/core';
import { LoadingInterceptor } from './shared/spinner/loading.interceptor';
import { TokenExpirationInterceptor } from './user/login/interceptors/token-expiration.interceptor';


export function authInterceptor(req: HttpRequest<unknown>, next: HttpHandlerFn) {
  const loginUrl: string = environment.api.login;

  if (req.url.includes(loginUrl)) {
    return next(req);
  }

  const token: string | null = localStorage.getItem('token');

  if (token) {
    const cloned: HttpRequest<unknown> = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
    return next(cloned);
  }
  return next(req);
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideNativeDateAdapter(),
    provideRouter(routes),
    provideHttpClient(
      withInterceptors([authInterceptor, LoadingInterceptor, TokenExpirationInterceptor])
    )
  ]
};
