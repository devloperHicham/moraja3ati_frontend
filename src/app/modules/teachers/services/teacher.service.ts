import { Injectable } from '@angular/core';
import { ConfigService } from '../../../services/config.service';
import { Observable, catchError, map } from 'rxjs';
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

  getAll(): Observable<Teacher[]> {
    return this.http
      .get<ApiResponse<Teacher[]>>(this.url, this.configService.httpOptions)
      .pipe(
        map((response) => response.data || []),
        catchError(this.configService.handleError<Teacher[]>('getAll')),
      );
  }

  show(id: number): Observable<Teacher> {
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
        catchError(this.configService.handleError<Teacher>('show')),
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

  affectTeachers(id: number): Observable<AffectTeacher[]> {
    const urlAffect = `${this.configService.URL_API}${this.configService.ENDPOINTS.affectTeachers}/${id}`;
    return this.http
      .get<
        ApiResponse<AffectTeacher[]>
      >(urlAffect, this.configService.httpOptions)
      .pipe(
        map((response) => response.data || []),
        catchError(
          this.configService.handleError<AffectTeacher[]>('affectTeachers'),
        ),
      );
  }
}
