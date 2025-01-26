import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ConfigService } from '../../../services/config.service';
import { Observable } from 'rxjs';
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
        catchError(this.configService.handleError<Student[]>('getAll')),
      );
  }

  show(id: number): Observable<Student> {
    const url = `${this.url}/${id}`;
    return this.http
      .get<ApiResponse<Student>>(url, this.configService.httpOptions)
      .pipe(
        map((response) => {
          if (!response.data) {
            throw new Error('Student not found');
          }
          return response.data;
        }),
        catchError(this.configService.handleError<Student>('show')),
      );
  }

  create(data: FormData): Observable<ApiResponse<void>> {
    return this.http.post<ApiResponse<void>>(this.url, data).pipe(
      map((response) => response),
      catchError(this.configService.handleError<ApiResponse<void>>('create')),
    );
  }

  update(id: number, data: FormData): Observable<ApiResponse<void>> {
    const url = `${this.url}/${id}?_method=PUT`;
    return this.http.post<ApiResponse<void>>(url, data).pipe(
      map((response) => response),
      catchError(this.configService.handleError<ApiResponse<void>>('update')),
    );
  }

  delete(id: number): Observable<ApiResponse<void>> {
    const url = `${this.url}/${id}`;
    return this.http
      .delete<ApiResponse<void>>(url, this.configService.httpOptions)
      .pipe(
        map((response) => response),
        catchError(this.configService.handleError<ApiResponse<void>>('delete')),
      );
  }

  classe(id: number): Observable<Classe[]> {
    const url = `${this.configService.URL_API}${this.configService.ENDPOINTS.classes}/${id}`;
    return this.http
      .get<ApiResponse<Classe[]>>(url, this.configService.httpOptions)
      .pipe(
        map((response) => response.data || []),
        catchError(this.configService.handleError<Classe[]>('classes')),
      );
  }
}
