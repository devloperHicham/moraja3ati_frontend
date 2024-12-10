import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ConfigService } from '../../../services/config.service';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { ApiResponse } from '../../../model/api-response';
import { Student } from '../models/student';
import { Classe } from '../models/classe';

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  private readonly url = `${this.configService.URL_API}${this.configService.ENDPOINTS.students}`;

  constructor(
    private http: HttpClient,
    private configService: ConfigService,
  ) {}

  /**
   * Fetch all students.
   */
  getAll(): Observable<Student[]> {
    return this.http
      .get<ApiResponse<Student[]>>(this.url, this.configService.httpOptions)
      .pipe(
        map((response) => response.data || []),
        catchError(() => {
          console.error('Error fetching students.');
          return of([]);
        }),
      );
  }

  /**
   * Fetch a single student by ID.
   * @param id - The ID of the student.
   */
  show(id: number): Observable<Student | null> {
    const url = `${this.url}/${id}`;
    return this.http
      .get<ApiResponse<Student>>(url, this.configService.httpOptions)
      .pipe(
        map((response) => response.data || null),
        catchError(() => {
          console.error('Error fetching student.');
          return of(null);
        }),
      );
  }

  /**
   * Create a new student entry.
   * @param data - The form data for the student.
   */
  create(data: FormData): Observable<ApiResponse<void>> {
    return this.http.post<ApiResponse<void>>(this.url, data).pipe(
      catchError(() => {
        console.error('Error creating student.');
        return of({
          success: false,
          message: 'Failed to create student.',
        } as ApiResponse<void>);
      }),
    );
  }

  /**
   * Update an existing student entry.
   * @param id - The ID of the student to update.
   * @param data - The updated form data.
   */
  update(id: number, data: FormData): Observable<ApiResponse<void>> {
    const url = `${this.url}/${id}?_method=PUT`;
    return this.http.post<ApiResponse<void>>(url, data).pipe(
      catchError(() => {
        console.error('Error updating student.');
        return of({
          success: false,
          message: 'Failed to update student.',
        } as ApiResponse<void>);
      }),
    );
  }

  /**
   * Delete a student entry by ID.
   * @param id - The ID of the student to delete.
   */
  delete(id: number): Observable<ApiResponse<void>> {
    const url = `${this.url}/${id}`;
    return this.http
      .delete<ApiResponse<void>>(url, this.configService.httpOptions)
      .pipe(
        catchError(() => {
          console.error('Error deleting student.');
          return of({
            success: false,
            message: 'Failed to delete student.',
          } as ApiResponse<void>);
        }),
      );
  }
  classe(id: number): Observable<Classe[]> {
    const url = `${this.configService.URL_API}${this.configService.ENDPOINTS.students}/${id}`;
    return this.http
      .get<ApiResponse<Classe[]>>(url, this.configService.httpOptions)
      .pipe(
        map((response) => response.data || []),
        catchError(() => {
          console.error('Error fetching data.');
          return of([]);
        }),
      );
  }
}
