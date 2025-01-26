import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ConfigService } from '../../../services/config.service';
import { catchError, map, Observable, of } from 'rxjs';
import { Level } from '../models/level';
import { ApiResponse } from '../../../model/api-response';

@Injectable({
  providedIn: 'root',
})
export class LevelService {
  private readonly url = `${this.configService.URL_API}${this.configService.ENDPOINTS.levels}`;

  constructor(
    private http: HttpClient,
    private configService: ConfigService,
  ) {}

  /**
   * Fetch all levels.
   * @returns Observable<Level[]>
   */
  getAll(): Observable<Level[]> {
    return this.http
      .get<ApiResponse<Level[]>>(this.url, this.configService.httpOptions)
      .pipe(
        map((response) => response.data || []),
        catchError(() => {
          console.error('Error fetching levels.');
          return of([]); // Return empty array on error
        }),
      );
  }

  /**
   * Fetch a specific level by ID.
   * @param id - Level ID
   * @returns Observable<Level | null>
   */
  show(id: number): Observable<Level | null> {
    const url = `${this.url}/${id}`;
    return this.http
      .get<ApiResponse<Level>>(url, this.configService.httpOptions)
      .pipe(
        map((response) => {
          if (!response.data) {
            throw new Error('Level not found');
          }
          return response.data;
        }),
        catchError(() => {
          console.error(`Error fetching level.`);
          return of(null); // Return null on error
        }),
      );
  }

  /**
   * Create a new level.
   * @param data - Level data
   * @returns Observable<ApiResponse<void>>
   */
  create(data: Level): Observable<ApiResponse<void>> {
    return this.http
      .post<ApiResponse<void>>(this.url, data, this.configService.httpOptions)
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
   * Update an existing level.
   * @param id - Level ID
   * @param data - Updated level data
   * @returns Observable<ApiResponse<void>>
   */
  update(id: number, data: Level): Observable<ApiResponse<void>> {
    const url = `${this.url}/${id}`;
    return this.http
      .put<ApiResponse<void>>(url, data, this.configService.httpOptions)
      .pipe(
        map((response) => response),
        catchError(() => {
          return of({
            success: false,
            message:
              'An error occurred while updating the level. Please try again.',
          } as ApiResponse<void>);
        }),
      );
  }

  /**
   * Delete a level by ID.
   * @param id - Level ID
   * @returns Observable<ApiResponse<void>>
   */
  delete(id: number): Observable<ApiResponse<void>> {
    const url = `${this.url}/${id}`;
    return this.http
      .delete<ApiResponse<void>>(url, this.configService.httpOptions)
      .pipe(
        map((response) => {
          if (!response.success) {
            throw new Error('Failed to delete level');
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
