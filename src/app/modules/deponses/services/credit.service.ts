import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, Observable, of } from 'rxjs';
import { ConfigService } from '../../../services/config.service';
import { Credit } from '../models/credit';
import { ApiResponse } from '../../../model/api-response';

@Injectable({
  providedIn: 'root',
})
export class CreditService {
  private readonly url = `${this.configService.URL_API}${this.configService.ENDPOINTS.credits}`;

  constructor(
    private http: HttpClient,
    private configService: ConfigService,
  ) {}

  /**
   * Fetch all credits.
   */
  getAll(): Observable<Credit[]> {
    return this.http
      .get<ApiResponse<Credit[]>>(this.url, this.configService.httpOptions)
      .pipe(
        map((response) => response.data || []),
        catchError(() => {
          console.error('Error fetching credits.');
          return of([]);
        }),
      );
  }

  /**
   * Fetch a single credit by ID.
   * @param id - The ID of the credit.
   */
  show(id: number): Observable<Credit | null> {
    const url = `${this.url}/${id}`;
    return this.http
      .get<ApiResponse<Credit>>(url, this.configService.httpOptions)
      .pipe(
        map((response) => {
          if (!response.data) {
            throw new Error('Credit data not found.');
          }
          return response.data;
        }),
        catchError(() => {
          console.error('Error fetching credit.');
          return of(null);
        }),
      );
  }

  /**
   * Create a new credit.
   * @param data - The FormData object to create the credit.
   */
  create(data: FormData): Observable<ApiResponse<void>> {
    return this.http.post<ApiResponse<void>>(this.url, data).pipe(
      map((response) => response),
      catchError(() => {
        return of({
          success: false,
          message: 'An error occurred while creating the credit.',
        } as ApiResponse<void>);
      }),
    );
  }

  /**
   * Update an existing credit.
   * @param id - The ID of the credit.
   * @param data - The FormData object containing updated credit data.
   */
  update(id: number, data: FormData): Observable<ApiResponse<void>> {
    const url = `${this.url}/${id}?_method=PUT`;
    return this.http.post<ApiResponse<void>>(url, data).pipe(
      map((response) => response),
      catchError(() => {
        return of({
          success: false,
          message: 'An error occurred while updating the credit.',
        } as ApiResponse<void>);
      }),
    );
  }

  /**
   * Delete a credit by ID.
   * @param id - The ID of the credit.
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
            message: 'An error occurred while deleting the credit.',
          } as ApiResponse<void>);
        }),
      );
  }
}
