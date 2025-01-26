import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ConfigService } from '../../../services/config.service';
import { catchError, map, Observable, of } from 'rxjs';
import { Matiere } from '../models/matiere';
import { ApiResponse } from '../../../model/api-response';

@Injectable({
  providedIn: 'root',
})
export class MatiereService {
  private readonly endpoint = `${this.configService.URL_API}${this.configService.ENDPOINTS.matieres}`;

  constructor(
    private http: HttpClient,
    private configService: ConfigService,
  ) {}

  /**
   * Fetch all matieres.
   * @returns Observable<Matiere[]>
   */
  getAll(): Observable<Matiere[]> {
    return this.http
      .get<
        ApiResponse<Matiere[]>
      >(this.endpoint, this.configService.httpOptions)
      .pipe(
        map((response) => response.data || []),
        catchError(() => {
          console.error('Error fetching matieres:');
          return of([]);
        }),
      );
  }

  /**
   * Fetch a specific matiere by ID.
   * @param id - Matiere ID
   * @returns Observable<Matiere | null>
   */
  show(id: number): Observable<Matiere | null> {
    const url = `${this.endpoint}/${id}`;
    return this.http
      .get<ApiResponse<Matiere>>(url, this.configService.httpOptions)
      .pipe(
        map((response) => {
          if (!response.data) {
            throw new Error('School not found');
          }
          return response.data;
        }),
        catchError(() => {
          console.error('Error fetching schools by ID.');
          return of(null); // Return null on error
        }),
      );
  }

  /**
   * Create a new matiere.
   * @param data - Matiere data
   * @returns Observable<ApiResponse<void>>
   */
  create(data: Matiere): Observable<ApiResponse<void>> {
    return this.http
      .post<
        ApiResponse<void>
      >(this.endpoint, data, this.configService.httpOptions)
      .pipe(
        map((response) => {
          if (!response.success) {
            throw new Error('Failed to update school');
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

  /**
   * Update an existing matiere.
   * @param id - Matiere ID
   * @param data - Updated matiere data
   * @returns Observable<ApiResponse<void>>
   */
  update(id: number, data: Matiere): Observable<ApiResponse<void>> {
    const url = `${this.endpoint}/${id}`;
    return this.http
      .put<ApiResponse<void>>(url, data, this.configService.httpOptions)
      .pipe(
        map((response) => response),
        catchError(() => {
          return of({
            success: false,
            message:
              'An error occurred while updating the matiere. Please try again.',
          } as ApiResponse<void>);
        }),
      );
  }

  /**
   * Delete a matiere by ID.
   * @param id - Matiere ID
   * @returns Observable<ApiResponse<void>>
   */
  delete(id: number): Observable<ApiResponse<void>> {
    const url = `${this.endpoint}/${id}`;
    return this.http
      .delete<ApiResponse<void>>(url, this.configService.httpOptions)
      .pipe(
        map((response) => {
          if (!response.success) {
            throw new Error('Failed to delete matiere');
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
}
