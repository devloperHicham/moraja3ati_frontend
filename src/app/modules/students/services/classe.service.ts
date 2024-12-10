import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ConfigService } from '../../../services/config.service';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Classe } from '../models/classe';
import { ApiResponse } from '../../../model/api-response';

@Injectable({
  providedIn: 'root',
})
export class ClasseService {
  private readonly url = `${this.configService.URL_API}${this.configService.ENDPOINTS.classes}`;

  constructor(private http: HttpClient, private configService: ConfigService) {}

  /**
   * Fetch all classe records.
   */
  getAll(): Observable<Classe[]> {
    return this.http
      .get<ApiResponse<Classe[]>>(this.url, this.configService.httpOptions)
      .pipe(
        map((response) => response.data || []),
        catchError(() => {
          console.error('Error fetching classe records.');
          return of([]);
        })
      );
  }

  /**
   * Fetch details of a specific classe by ID.
   * @param id - The ID of the classe to fetch.
   */
  show(id: number): Observable<Classe | null> {
    const url = `${this.url}/${id}`;
    return this.http
      .get<ApiResponse<Classe>>(url, this.configService.httpOptions)
      .pipe(
        map((response) => response.data || null),
        catchError(() => {
          console.error('Error fetching classe details.');
          return of(null);
        })
      );
  }

  /**
   * Create a new classe.
   * @param data - The data for the new classe.
   */
  create(data: Classe): Observable<ApiResponse<void>> {
    return this.http
      .post<ApiResponse<void>>(this.url, data, this.configService.httpOptions)
      .pipe(
        catchError(() => {
          console.error('Error creating classe.');
          return of({
            success: false,
            message: 'Failed to create classe.',
          } as ApiResponse<void>);
        })
      );
  }

  /**
   * Update an existing classe by ID.
   * @param id - The ID of the classe to update.
   * @param data - The updated data for the classe.
   */
  update(id: number, data: Classe): Observable<ApiResponse<void>> {
    const url = `${this.url}/${id}`;
    return this.http
      .put<ApiResponse<void>>(url, data, this.configService.httpOptions)
      .pipe(
        catchError(() => {
          console.error('Error updating classe.');
          return of({
            success: false,
            message: 'Failed to update classe.',
          } as ApiResponse<void>);
        })
      );
  }

  /**
   * Delete a classe by ID.
   * @param id - The ID of the classe to delete.
   */
  delete(id: number): Observable<ApiResponse<void>> {
    const url = `${this.url}/${id}`;
    return this.http
      .delete<ApiResponse<void>>(url, this.configService.httpOptions)
      .pipe(
        catchError(() => {
          console.error('Error deleting classe.');
          return of({
            success: false,
            message: 'Failed to delete classe.',
          } as ApiResponse<void>);
        })
      );
  }
    /**
   * Fetch details of a specific classe by ID.
   * @param id - The ID of the classe to fetch.
   */
    showByStudentID(id: number): Observable<Classe[]> {
      const url = `${this.url}/${id}`;
      return this.http
        .get<ApiResponse<Classe[]>>(url, this.configService.httpOptions)
        .pipe(
          map((response) => response.data || []),
          catchError(() => {
            console.error('Error fetching classe records.');
            return of([]);
          })
        );
    }
}
