import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ConfigService } from '../../../services/config.service';
import { catchError, map, Observable, of } from 'rxjs';
import { Cycle } from '../models/cycle';
import { ApiResponse } from '../../../model/api-response';

@Injectable({
  providedIn: 'root',
})
export class CycleService {
  private readonly url = `${this.configService.URL_API}${this.configService.ENDPOINTS.cycles}`;

  constructor(
    private http: HttpClient,
    private configService: ConfigService,
  ) {}

  getAll(): Observable<Cycle[]> {
    return this.http
      .get<ApiResponse<Cycle[]>>(this.url, this.configService.httpOptions)
      .pipe(
        map((response) => response.data || []),
        catchError(() => {
          console.error('Error fetching cycles.');
          return of([]); // Fallback for errors
        }),
      );
  }

  show(id: number): Observable<Cycle | null> {
    const url = `${this.url}/${id}`;
    return this.http
      .get<ApiResponse<Cycle>>(url, this.configService.httpOptions)
      .pipe(
        map((response) => {
          if (!response.data) {
            throw new Error('Cycle data not found');
          }
          return response.data;
        }),
        catchError(() => {
          console.error('Error fetching group.');
          return of(null); // Retourner un objet Cycle vide en cas d'erreur
        }),
      );
  }

  create(data: Cycle): Observable<ApiResponse<void>> {
    return this.http
      .post<ApiResponse<void>>(this.url, data, this.configService.httpOptions)
      .pipe(
        map((response) => {
          if (!response.success) {
            throw new Error('Failed to create cycle');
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

  update(id: number, data: Cycle): Observable<ApiResponse<void>> {
    const url = `${this.url}/${id}`;
    return this.http
      .put<ApiResponse<void>>(url, data, this.configService.httpOptions)
      .pipe(
        map((response) => {
          if (!response.success) {
            throw new Error('Failed to update cycle');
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

  delete(id: number): Observable<ApiResponse<void>> {
    const url = `${this.url}/${id}`;

    return this.http
      .delete<ApiResponse<void>>(url, this.configService.httpOptions)
      .pipe(
        map((response) => {
          if (!response.success) {
            throw new Error('Failed to delete cycle');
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
