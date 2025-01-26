import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, catchError, map, of } from 'rxjs';
import { Login } from '../model/login';
import { Router } from '@angular/router';
import { ConfigService } from '../services/config.service';
import { JwtHelperService } from '@auth0/angular-jwt';
import { LoginResponse } from '../model/login-response.type';
import { LoginSuccess } from '../model/login-success';
import { User } from '../modules/admin/model/user';

@Injectable({
  providedIn: 'root',
})

export class AuthService {
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);
  private readonly jwtHelper = inject(JwtHelperService);

  constructor(
    private http: HttpClient,
    private router: Router,
    private configService: ConfigService,
  ) {}

  login(credentials: Login): Observable<LoginResponse> {
    const url = `${this.configService.URL_API}${this.configService.ENDPOINTS.login}`;
    return this.http
      .post<LoginResponse>(url, credentials, this.configService.httpOptions)
      .pipe(
        map((response) => {
          const loginSuccessData = response as LoginSuccess;
          // Save token and update state on successful login
          localStorage.setItem('access_token', loginSuccessData.access_token);
          this.isAuthenticatedSubject.next(true);
          this.getUserInfoFromToken(loginSuccessData.access_token);
          this.router.navigate(['/']).then(() => {
             window.location.reload(); // As a last resort, refresh the page
          });
          return response; // Ensure the response is returned
        }),
        catchError(() => {
          console.error('Error during login.');
          return of(); // Return null on error
        }),
      );
  }

  logout(): void {
    localStorage.removeItem('access_token');
    this.isAuthenticatedSubject.next(false);
    this.router.navigate(['/login']);
  }

  isAuthenticated(): boolean {
    const token = localStorage.getItem('access_token');
    return token ? !this.jwtHelper.isTokenExpired(token) : false;
  }

  refreshToken(): Observable<LoginResponse> {
    const url = `${this.configService.URL_API}${this.configService.ENDPOINTS.refresh}`;
    return this.http
      .post<LoginResponse>(url, {}, this.configService.httpOptions)
      .pipe(
        map((response) => {
          const refreshedToken = response as LoginSuccess;
          localStorage.setItem('access_token', refreshedToken.access_token);
          this.isAuthenticatedSubject.next(true);
          return response;
        }),
        catchError((error) => {
          console.error('Error refreshing token:', error);
          this.logout();
          return of();
        }),
      );
  }
  private getUserInfoFromToken(token: string): User | null {
    try {
      const decodedToken = this.jwtHelper.decodeToken(token);
      //  Use 'sub' as it's often used for user identifier, or use the correct name for your user id
      return decodedToken
        ? {
            id: 0,
            name: decodedToken.name,
            email: decodedToken.email,
            password: '',
            role_id: decodedToken.role_id,
            school_id: decodedToken.school_id,
            school_name: '',
            active: 0,
          }
        : null; // return null if the token can't be decoded
    } catch (error) {
      console.error('Error decoding token:', error);
      return null;
    }
  }
}
