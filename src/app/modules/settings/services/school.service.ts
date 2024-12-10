import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, Observable, of } from 'rxjs';
import { ConfigService } from '../../../services/config.service';
import { School } from '../models/school';
import { ApiResponse } from '../../../model/api-response';

@Injectable({
  providedIn: 'root',
})
export class SchoolService {
  private readonly endpoint = `${this.configService.URL_API}${this.configService.ENDPOINTS.schools}`;

  constructor(
    private http: HttpClient,
    private configService: ConfigService
  ) {}

  getAll(): Observable<School[]> {
    return this.http
      .get<ApiResponse<School[]>>(this.endpoint, this.configService.httpOptions)
      .pipe(
        map((response) => response.data || []),
        catchError(() => {
          console.error('Error fetching schools.');
          return of([]); // Fallback with an empty array
        })
      );
  }

  show(id: number): Observable<School | null> {
    const url = `${this.endpoint}/${id}`;
    return this.http
      .get<ApiResponse<School>>(url, this.configService.httpOptions)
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
        })
      );
  }

  create(data: School): Observable<ApiResponse<void>> {
    return this.http
      .post<ApiResponse<void>>(this.endpoint, data, this.configService.httpOptions)
      .pipe(
        map((response) => {
          if (!response.success) {
            throw new Error('Failed to create school');
          }
          return response;
        }),
        catchError(() => {
          return of({
            success: false,
            message: 'An error occurred while creating the school. Please try again.',
          } as ApiResponse<void>);
        })
      );
  }

  update(id: number, data: School): Observable<ApiResponse<void>> {
    const url = `${this.endpoint}/${id}`;
    return this.http
      .put<ApiResponse<void>>(url, data, this.configService.httpOptions)
      .pipe(
        map((response) => {
          if (!response.success) {
            throw new Error('Failed to update school');
          }
          return response;
        }),
        catchError(() => {
          return of({
            success: false,
            message: 'An error occurred while updating the school. Please try again.',
          } as ApiResponse<void>);
        })
      );
  }

  delete(id: number): Observable<ApiResponse<void>> {
    const url = `${this.endpoint}/${id}`;
    return this.http
      .delete<ApiResponse<void>>(url, this.configService.httpOptions)
      .pipe(
        map((response) => {
          if (!response.success) {
            throw new Error('Failed to delete school');
          }
          return response;
        }),
        catchError(() => {
          return of({
            success: false,
            message: 'An error occurred while deleting the school. Please try again.',
          } as ApiResponse<void>);
        })
      );
  }
}
