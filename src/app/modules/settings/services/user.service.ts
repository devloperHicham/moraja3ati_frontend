import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, Observable, of } from 'rxjs';
import { ConfigService } from '../../../services/config.service';
import { User } from '../models/user';
import { ApiResponse } from '../../../model/api-response';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly endpoint = `${this.configService.URL_API}${this.configService.ENDPOINTS.users}`;

  constructor(
    public http: HttpClient,
    private configService: ConfigService,
  ) {}

  getAll(): Observable<User[]> {
    return this.http
      .get<ApiResponse<User[]>>(this.endpoint, this.configService.httpOptions)
      .pipe(
        map((response) => response.data || []),
        catchError(() => {
          console.error('Error fetching users.');
          return of([]); // Return empty array on error
        }),
      );
  }

  show(id: number): Observable<User | null> {
    const url = `${this.endpoint}/${id}`;
    return this.http
      .get<ApiResponse<User>>(url, this.configService.httpOptions)
      .pipe(
        map((response) => {
          if (!response.data) {
            throw new Error('User not found');
          }
          return response.data;
        }),
        catchError(() => {
          console.error(`Error fetching user with ID`);
          return of(null); // Return null if the user isn't found
        }),
      );
  }

  create(data: User): Observable<ApiResponse<void>> {
    return this.http
      .post<
        ApiResponse<void>
      >(this.endpoint, data, this.configService.httpOptions)
      .pipe(
        map((response) => {
          if (!response.success) {
            throw new Error('Failed to create user');
          }
          return response;
        }),
        catchError((error) => {
          return of({
            success: false,
            message: error.error.message,
          } as ApiResponse<void>);
        }),
      );
  }

  update(id: number, data: User): Observable<ApiResponse<void>> {
    const url = `${this.endpoint}/${id}`;
    return this.http
      .put<ApiResponse<void>>(url, data, this.configService.httpOptions)
      .pipe(
        map((response) => {
          if (!response.success) {
            throw new Error('Failed to update user');
          }
          return response;
        }),
        catchError((error) => {
          return of({
            success: false,
            message: error.error.message,
          } as ApiResponse<void>);
        }),
      );
  }

  delete(id: number): Observable<ApiResponse<void>> {
    const url = `${this.endpoint}/${id}`;
    return this.http
      .delete<ApiResponse<void>>(url, this.configService.httpOptions)
      .pipe(
        map((response) => {
          if (!response.success) {
            throw new Error('Failed to delete user');
          }
          return response;
        }),
        catchError((error) => {
          return of({
            success: false,
            message: error.error.message,
          } as ApiResponse<void>);
        }),
      );
  }

  // Method to switch between users by ID
  session(id: number): Observable<ApiResponse<void>> {
    const url = `${this.endpoint}/${id}`;
    return this.http
      .get<ApiResponse<void>>(url, this.configService.httpOptions)
      .pipe(
        map((response) => response),
        catchError(() => {
          return of({
            success: false,
            message: 'Error switching users',
          } as ApiResponse<void>);
        }),
      );
  }
}
