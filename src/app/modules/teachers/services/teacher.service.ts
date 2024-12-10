import { Injectable } from '@angular/core';
import { ConfigService } from '../../../services/config.service';
import { Observable, catchError, map, of } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { ApiResponse } from '../../../model/api-response';
import { Teacher } from '../models/teacher';
import { AffectTeacher } from '../models/affect-teacher';

@Injectable({
  providedIn: 'root',
})
export class TeacherService {
  private readonly url = `${this.configService.URL_API}${this.configService.ENDPOINTS.teachers}`;

  constructor(
    private http: HttpClient,
    private configService: ConfigService,
  ) {}

  /**
   * Fetch all teachers.
   * @returns Observable<Teacher[]> - List of teachers or empty array in case of error.
   */
  getAll(): Observable<Teacher[]> {
    return this.http
      .get<ApiResponse<Teacher[]>>(this.url, this.configService.httpOptions)
      .pipe(
        map((response) => response.data || []),
        catchError(() => {
          console.error('Error fetching teachers.');
          return of([]); // Fallback for errors
        }),
      );
  }

  /**
   * Fetch a specific teacher by ID.
   * @param id - The ID of the teacher.
   * @returns Observable<Teacher | null> - The teacher data or null if not found.
   */
  show(id: number): Observable<Teacher | null> {
    const url = `${this.url}/${id}`;
    return this.http
      .get<ApiResponse<Teacher>>(url, this.configService.httpOptions)
      .pipe(
        map((response) => {
          if (!response.data) {
            throw new Error('Teacher not found');
          }
          return response.data;
        }),
        catchError(() => {
          console.error('Error fetching teacher.');
          return of(null); // Return null in case of error
        }),
      );
  }

  /**
   * Create a new teacher record with form data.
   * @param data - The form data for creating a teacher.
   * @returns Observable<ApiResponse<void>> - The result of the creation.
   */
  create(data: FormData): Observable<ApiResponse<void>> {
    return this.http.post<ApiResponse<void>>(this.url, data).pipe(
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
   * Update an existing teacher record with form data.
   * @param id - The ID of the teacher to update.
   * @param data - The form data for updating the teacher.
   * @returns Observable<ApiResponse<void>> - The result of the update.
   */
  update(id: number, data: FormData): Observable<ApiResponse<void>> {
    const url = `${this.url}/${id}?_method=PUT`;
    return this.http.post<ApiResponse<void>>(url, data).pipe(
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
   * Delete a teacher by ID.
   * @param id - The ID of the teacher to delete.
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
   * Affect teachers to a specific group or task.
   * @param id - The ID of the group/task to affect teachers.
   * @returns Observable<Teacher> - The result of affecting teachers.
   */
  affectTeachers(id: number): Observable<AffectTeacher[]> {
    const urlAffect = `${this.configService.URL_API}${this.configService.ENDPOINTS.affectTeachers}${id}`;
    return this.http
      .get<
        ApiResponse<AffectTeacher[]>
      >(urlAffect, this.configService.httpOptions)
      .pipe(
        map((response) => response.data || []),
        catchError(() => {
          console.error('Error fetching teachers.');
          return of([]); // Fallback for errors
        }),
      );
  }
}
