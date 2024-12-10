import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, Observable, of } from 'rxjs';
import { ConfigService } from '../../../services/config.service';
import { Deponse } from '../models/deponse';
import { ApiResponse } from '../../../model/api-response';

@Injectable({
  providedIn: 'root',
})
export class DeponseService {
  private readonly url = `${this.configService.URL_API}${this.configService.ENDPOINTS.deponses}`;

  constructor(
    private http: HttpClient,
    private configService: ConfigService,
  ) {}

  /**
   * Fetch all deponses.
   */
  getAll(): Observable<Deponse[]> {
    return this.http
      .get<ApiResponse<Deponse[]>>(this.url, this.configService.httpOptions)
      .pipe(
        map((response) => response.data || []),
        catchError(() => {
          console.error('Error fetching deponses.');
          return of([]);
        }),
      );
  }

  /**
   * Fetch a single deponse by ID.
   * @param id - The ID of the deponse.
   */
  show(id: number): Observable<Deponse | null> {
    const url = `${this.url}/${id}`;
    return this.http
      .get<ApiResponse<Deponse>>(url, this.configService.httpOptions)
      .pipe(
        map((response) => {
          if (!response.data) {
            throw new Error('Deponse data not found.');
          }
          return response.data;
        }),
        catchError(() => {
          console.error('Error fetching deponse.');
          return of(null);
        }),
      );
  }

  /**
   * Create a new deponse.
   * @param data - The FormData object to create the deponse.
   */
  create(data: FormData): Observable<ApiResponse<void>> {
    return this.http
      .post<ApiResponse<void>>(this.url, data)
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
   * Update an existing deponse.
   * @param id - The ID of the deponse.
   * @param data - The FormData object containing updated deponse data.
   */
  update(id: number, data: FormData): Observable<ApiResponse<void>> {
    const url = `${this.url}/${id}?_method=PUT`;
    return this.http
      .post<ApiResponse<void>>(url, data)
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
   * Delete a deponse by ID.
   * @param id - The ID of the deponse.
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
}
