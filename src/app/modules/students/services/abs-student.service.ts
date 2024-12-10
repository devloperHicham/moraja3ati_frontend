import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, Observable, of } from 'rxjs';
import { ConfigService } from '../../../services/config.service';
import { AbsStudent } from '../models/abs-student';
import { ApiResponse } from '../../../model/api-response';

@Injectable({
  providedIn: 'root',
})
export class AbsStudentService {
  private readonly url = `${this.configService.URL_API}${this.configService.ENDPOINTS.absStudents}`;

  constructor(
    private http: HttpClient,
    private configService: ConfigService,
  ) {}

  /**
   * Fetch all absent students.
   */
  getAll(): Observable<AbsStudent[]> {
    return this.http
      .get<ApiResponse<AbsStudent[]>>(this.url, this.configService.httpOptions)
      .pipe(
        map((response) => response.data || []),
        catchError(() => {
          console.error('Error fetching absent students.');
          return of([]);
        }),
      );
  }

  /**
   * Fetch a single absent student by ID.
   * @param id - The ID of the absent student.
   */
  show(id: number): Observable<AbsStudent | null> {
    const url = `${this.url}/${id}`;
    return this.http
      .get<ApiResponse<AbsStudent>>(url, this.configService.httpOptions)
      .pipe(
        map((response) => {
          if (!response.data) {
            throw new Error('Absent student data not found.');
          }
          return response.data;
        }),
        catchError(() => {
          console.error('Error fetching absent student.');
          return of(null);
        }),
      );
  }

  /**
   * Create a new absent student entry.
   * @param data - The absent student data.
   */
  create(data: AbsStudent): Observable<ApiResponse<void>> {
    return this.http
      .post<ApiResponse<void>>(this.url, data, this.configService.httpOptions)
      .pipe(
        map((response) => response),
        catchError(() => {
          return of({
            success: false,
            message: 'An error occurred while creating the absent student entry.',
          } as ApiResponse<void>);
        }),
      );
  }

  /**
   * Update an existing absent student entry.
   * @param id - The ID of the absent student entry.
   * @param data - The updated absent student data.
   */
  update(id: number, data: AbsStudent): Observable<ApiResponse<void>> {
    const url = `${this.url}/${id}`;
    return this.http
      .put<ApiResponse<void>>(url, data, this.configService.httpOptions)
      .pipe(
        map((response) => response),
        catchError(() => {
          return of({
            success: false,
            message: 'An error occurred while updating the absent student entry.',
          } as ApiResponse<void>);
        }),
      );
  }

  /**
   * Delete an absent student entry by ID.
   * @param id - The ID of the absent student entry.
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
            message: 'An error occurred while deleting the absent student entry.',
          } as ApiResponse<void>);
        }),
      );
  }

  /**
   * Download an Excel report of absent students for a group on a specific date.
   * @param groupe - The group ID.
   * @param date - The date of the report.
   */
  downloadExcel(groupe: number, date: string): Observable<Blob> {
    const url = `${this.configService.URL_API}${this.configService.ENDPOINTS.downloadAbsentStudents}`;
    return this.http.post(url, { groupe_id: groupe, date: date }, {
      headers: new HttpHeaders({
        Authorization: `Bearer ${localStorage.getItem('access_token')}`,
      }),
      responseType: 'blob',
    }).pipe(
      catchError(() => {
        console.error('Error downloading Excel report for absent students.');
        return of(new Blob()); // Fallback for errors
      }),
    );
  }
}
