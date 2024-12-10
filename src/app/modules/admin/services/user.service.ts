import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, Observable, of } from 'rxjs';
import { ConfigService } from '../../../services/config.service';
import { User } from '../model/user';
import { EditPassword } from '../model/edit-password';
import { ApiResponse } from '../../../model/api-response';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly url = `${this.configService.URL_API}${this.configService.ENDPOINTS.users}`;

  constructor(
    private http: HttpClient,
    private configService: ConfigService,
  ) {}

  /**
   * Fetch all users.
   */
  getAll(): Observable<User[]> {
    return this.http
      .get<ApiResponse<User[]>>(this.url, this.configService.httpOptions)
      .pipe(
        map((response) => response.data || []),
        catchError(() => {
          console.error('Error fetching users.');
          return of([]);
        }),
      );
  }

  /**
   * Fetch a single user by ID.
   * @param id - The ID of the user.
   */
  show(id: number): Observable<User | null> {
    const url = `${this.url}/${id}`;
    return this.http
      .get<ApiResponse<User>>(url, this.configService.httpOptions)
      .pipe(
        map((response) => {
          if (!response.data) {
            throw new Error('User data not found.');
          }
          return response.data;
        }),
        catchError(() => {
          console.error('Error fetching user.');
          return of(null);
        }),
      );
  }

  /**
   * Create a new user.
   * @param data - The user object to create.
   */
  create(data: User): Observable<ApiResponse<void>> {
    return this.http
      .post<ApiResponse<void>>(this.url, data, this.configService.httpOptions)
      .pipe(
        map((response) => response),
        catchError(() => {
          return of({
            success: false,
            message: 'An error occurred. Please try again.',
          } as ApiResponse<void>);
        }),
      );
  }

  /**
   * Update an existing user.
   * @param id - The ID of the user.
   * @param data - The updated user data.
   */
  update(id: number, data: User): Observable<ApiResponse<void>> {
    const url = `${this.url}/${id}`;
    return this.http
      .put<ApiResponse<void>>(url, data, this.configService.httpOptions)
      .pipe(
        map((response) => response),
        catchError(() => {
          return of({
            success: false,
            message: 'An error occurred. Please try again.',
          } as ApiResponse<void>);
        }),
      );
  }

  /**
   * Delete a user by ID.
   * @param id - The ID of the user.
   */
  delete(id: number): Observable<ApiResponse<void>> {
    const url = `${this.url}/${id}`;
    return this.http
      .delete<ApiResponse<void>>(url, this.configService.httpOptions)
      .pipe(
        map((response) => response),
        catchError(() => {
          return of({
            success: false,
            message: 'An error occurred. Please try again.',
          } as ApiResponse<void>);
        }),
      );
  }

  /**
   * Edit the password of a user.
   * @param data - The object containing password details.
   */
  editPassword(data: EditPassword): Observable<ApiResponse<void>> {
    const url = `${this.configService.URL_API}${this.configService.ENDPOINTS.editPassword}`;
    return this.http
      .post<ApiResponse<void>>(url, data, this.configService.httpOptions)
      .pipe(
        map((response) => response),
        catchError(() => {
          return of({
            success: false,
            message: 'An error occurred while updating the password.',
          } as ApiResponse<void>);
        }),
      );
  }
}
