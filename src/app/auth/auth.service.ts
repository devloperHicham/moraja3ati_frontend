import {
  DestroyRef,
  Injectable,
  inject,
  signal,
  WritableSignal,
} from '@angular/core';
import { HttpClient, HttpContext, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, catchError, of, tap, throwError } from 'rxjs';
import { JwtHelperService } from '@auth0/angular-jwt';
import { IS_PUBLIC } from './auth.interceptor';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { User } from '../modules/settings/models/user';
import { LoginResponse } from '../model/login-response.type';
import { Login } from '../model/login';
import { LoginSuccess } from '../model/login-success';
import { ConfigService } from '../services/config.service';
import { NgxSpinnerService } from 'ngx-spinner';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly jwtHelper = inject(JwtHelperService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly configService = inject(ConfigService);
  private readonly CONTEXT = {
    context: new HttpContext().set(IS_PUBLIC, true),
  };
  private readonly spinner = inject(NgxSpinnerService);
  private readonly TOKEN_EXPIRY_THRESHOLD_MINUTES = 5;

  get user(): WritableSignal<User | null> {
    const token = localStorage.getItem('access_token');
    return signal(token ? this.jwtHelper.decodeToken(token) : null);
  }

  isAuthenticated(): boolean {
    return !this.jwtHelper.isTokenExpired();
  }

  login(body: Login): Observable<LoginResponse | null> {
    return this.http
      .post<LoginResponse>(
        `${this.configService.URL_API}auth/login`,
        body,
        this.CONTEXT,
      )
      .pipe(
        tap((data) => {
          const loginSuccessData = data as LoginSuccess;
          this.storeTokens(loginSuccessData);
          this.scheduleTokenRefresh(loginSuccessData.access_token);
        }),
        catchError(() => throwError(() => new Error('Login failed.'))),
      );
  }

  logout(): void {
    const refresh_token = localStorage.getItem('refresh_token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${refresh_token}`,
    });

    this.http
      .post<LoginResponse>(
        `${this.configService.URL_API}auth/logout`,
        { refresh_token },
        { headers },
      )
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        this.router.navigateByUrl('login');
      });
  }

  storeTokens(data: LoginSuccess): void {
    localStorage.setItem('access_token', data.access_token);
    localStorage.setItem('refresh_token', data.refresh_token);
  }

  refreshToken(): Observable<LoginResponse | null> {
    const refresh_token = localStorage.getItem('refresh_token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${refresh_token}`,
    });
    if (!refresh_token) {
      return of();
    }

    return this.http
      .post<LoginResponse>(
        `${this.configService.URL_API}auth/refresh`,
        { refresh_token },
        { headers },
      )
      .pipe(
        catchError(() => of()),
        tap((data) => {
          const loginSuccessData = data as LoginSuccess;
          this.storeTokens(loginSuccessData);
          this.scheduleTokenRefresh(loginSuccessData.access_token);
        }),
      );
  }

  scheduleTokenRefresh(token: string): void {
    const expirationTime = this.jwtHelper
      .getTokenExpirationDate(token)
      ?.getTime();
    const refreshTime = expirationTime
      ? expirationTime - this.TOKEN_EXPIRY_THRESHOLD_MINUTES * 60 * 1000
      : Date.now();
    const refreshInterval = refreshTime - Date.now();

    if (refreshInterval > 0) {
      setTimeout(() => {
        this.refreshToken()
          .pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe();
      }, refreshInterval);
    }
  }
}
