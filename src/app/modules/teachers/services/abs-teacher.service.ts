import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ConfigService } from '../../../services/config.service';
import { catchError, map, Observable, of } from 'rxjs';
import { AbsTeacher } from '../models/abs-teacher';
import { ApiResponse } from '../../../model/api-response';

@Injectable({
  providedIn: 'root',
})
export class AbsTeacherService {
  private readonly url = `${this.configService.URL_API}${this.configService.ENDPOINTS.absTeachers}`;

  constructor(
    private http: HttpClient,
    private configService: ConfigService,
  ) {}

  /**
   * Fetch all absent teachers.
   * @returns Observable<AbsTeacher[]> - List of absent teachers or empty array in case of error.
   */
  getAll(): Observable<AbsTeacher[]> {
    return this.http
      .get<ApiResponse<AbsTeacher[]>>(this.url, this.configService.httpOptions)
      .pipe(
        map((response) => response.data || []),
        catchError(() => {
          console.error('Error fetching absent teachers.');
          return of([]); // Fallback for errors
        }),
      );
  }

  /**
   * Fetch a specific absent teacher by ID.
   * @param id - The ID of the absent teacher.
   * @returns Observable<AbsTeacher | null> - The absent teacher data or null if not found.
   */
  show(id: number): Observable<AbsTeacher[]> {
    const url = `${this.url}/${id}`;
    return this.http
      .get<ApiResponse<AbsTeacher[]>>(url, this.configService.httpOptions)
      .pipe(
        map((response) => {
          if (!response.data) {
            throw new Error('Absent teacher not found');
          }
          return response.data;
        }),
        catchError(() => {
          console.error('Error fetching absent teacher.');
          return of([]); // Return null in case of error
        }),
      );
  }

  /**
   * Create a new absent teacher record.
   * @param data - The absent teacher data to be created.
   * @returns Observable<ApiResponse<void>> - The result of the creation.
   */
  create(data: AbsTeacher): Observable<ApiResponse<void>> {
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
   * Update an existing absent teacher record.
   * @param id - The ID of the absent teacher to update.
   * @param data - The updated data for the absent teacher.
   * @returns Observable<ApiResponse<void>> - The result of the update.
   */
  update(id: number, data: AbsTeacher): Observable<ApiResponse<void>> {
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
   * Delete an absent teacher record by ID.
   * @param id - The ID of the absent teacher to delete.
   * @returns Observable<ApiResponse<void>> - The result of the deletion.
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
   * Download an Excel file with absent teachers for a specific group and date.
   * @param groupe - The group ID.
   * @param date - The date of absence.
   * @returns Observable<Blob> - The Blob data for the Excel file.
   */
  downloadExcel(id: number): Observable<Blob | null> {
    const url = `${this.configService.URL_API}${this.configService.ENDPOINTS.downloadAbsentTeachers}${id}`;
    return this.http
      .post<Blob>(
        url,
        {},
        {
          headers: new HttpHeaders({
            Authorization: 'Bearer ' + localStorage.getItem('access_token'),
          }),
          responseType: 'blob' as 'json',
        },
      )
      .pipe(
        catchError(() => {
          console.error('Error downloading receipt paiement.');
          return of(null); // Return null in case of error
        }),
      );
  }
}
