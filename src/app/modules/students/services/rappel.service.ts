import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ConfigService } from '../../../services/config.service';
import { catchError, map, Observable, of } from 'rxjs';
import { Rappel } from '../models/rappel';
import { ApiResponse } from '../../../model/api-response';

@Injectable({
  providedIn: 'root',
})
export class RappelService {
  private readonly url = `${this.configService.URL_API}${this.configService.ENDPOINTS.rappels}`;

  constructor(
    private http: HttpClient,
    private configService: ConfigService,
  ) {}

  /**
   * Get all rappels
   * @returns Observable with a list of rappels or an empty array in case of error
   */
  getAll(): Observable<Rappel[]> {
    return this.http
      .get<ApiResponse<Rappel[]>>(this.url, this.configService.httpOptions)
      .pipe(
        map((response) => response.data || []),
        catchError(() => {
          console.error('Error fetching rappels.');
          return of([]); // Fallback for errors
        }),
      );
  }

  /**
   * Get a single rappel by ID
   * @param id - The ID of the rappel to fetch
   * @returns Observable with the rappel data or null in case of error
   */
  show(id: number): Observable<Rappel | null> {
    const url = `${this.url}/${id}`;
    return this.http
      .get<ApiResponse<Rappel>>(url, this.configService.httpOptions)
      .pipe(
        map((response) => {
          if (!response.data) {
            throw new Error('Rappel data not found');
          }
          return response.data;
        }),
        catchError(() => {
          console.error('Error fetching rappel.');
          return of(null); // Fallback for errors
        }),
      );
  }

  /**
   * Create a new rappel
   * @param data - The rappel data to create
   * @returns Observable with the result of the creation or an error message in case of failure
   */
  create(data: Rappel): Observable<ApiResponse<void>> {
    return this.http
      .post<ApiResponse<void>>(this.url, data, this.configService.httpOptions)
      .pipe(
        map((response) => response),
        catchError(() => {
          return of({
            success: false,
            message: 'Une erreur est survenue. Veuillez réessayer.',
          } as ApiResponse<void>);
        }),
      );
  }

  /**
   * Update an existing rappel by ID
   * @param id - The ID of the rappel to update
   * @param data - The updated rappel data
   * @returns Observable with the result of the update or an error message in case of failure
   */
  update(id: number, data: Rappel): Observable<ApiResponse<void>> {
    const url = `${this.url}/${id}`;
    return this.http
      .put<ApiResponse<void>>(url, data, this.configService.httpOptions)
      .pipe(
        map((response) => response),
        catchError(() => {
          return of({
            success: false,
            message: 'Une erreur est survenue. Veuillez réessayer.',
          } as ApiResponse<void>);
        }),
      );
  }

  /**
   * Delete a rappel by ID
   * @param id - The ID of the rappel to delete
   * @returns Observable with the result of the deletion or an error message in case of failure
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
            message: 'Une erreur est survenue. Veuillez réessayer.',
          } as ApiResponse<void>);
        }),
      );
  }
}
