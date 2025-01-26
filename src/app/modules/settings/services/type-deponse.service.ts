import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, Observable, of } from 'rxjs';
import { ConfigService } from '../../../services/config.service';
import { TypeDeponse } from '../models/type-deponse';
import { ApiResponse } from '../../../model/api-response';

@Injectable({
  providedIn: 'root',
})
export class TypeDeponseService {
  private readonly endpoint = `${this.configService.URL_API}${this.configService.ENDPOINTS.typeDeponse}`;

  constructor(
    public http: HttpClient,
    private configService: ConfigService,
  ) {}

  getAll(): Observable<TypeDeponse[]> {
    return this.http
      .get<
        ApiResponse<TypeDeponse[]>
      >(this.endpoint, this.configService.httpOptions)
      .pipe(
        map((response) => response.data || []),
        catchError(() => {
          console.error('Error fetching type deponses.');
          return of([]); // Fallback with an empty array
        }),
      );
  }

  show(id: number): Observable<TypeDeponse | null> {
    const url = `${this.endpoint}/${id}`;
    return this.http
      .get<ApiResponse<TypeDeponse>>(url, this.configService.httpOptions)
      .pipe(
        map((response) => {
          if (!response.data) {
            throw new Error('Type Deponse not found');
          }
          return response.data;
        }),
        catchError(() => {
          console.error(`Error fetching Type Deponse with ID`);
          return of(null); // Return null if the resource isn't found
        }),
      );
  }

  create(data: TypeDeponse): Observable<ApiResponse<void>> {
    return this.http
      .post<
        ApiResponse<void>
      >(this.endpoint, data, this.configService.httpOptions)
      .pipe(
        map((response) => {
          if (!response.success) {
            throw new Error('Failed to update type de deponse');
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

  update(id: number, data: TypeDeponse): Observable<ApiResponse<void>> {
    const url = `${this.endpoint}/${id}`;
    return this.http
      .put<ApiResponse<void>>(url, data, this.configService.httpOptions)
      .pipe(
        map((response) => response),
        catchError(() => {
          return of({
            success: false,
            message:
              'An error occurred while updating the type deponse. Please try again.',
          } as ApiResponse<void>);
        }),
      );
  }

  delete(id: number): Observable<ApiResponse<void>> {
    const url = `${this.endpoint}/${id}`;
    return this.http
      .delete<ApiResponse<void>>(url, this.configService.httpOptions)
      .pipe(
        map((response) => {
          if (!response.success) {
            throw new Error('Failed to delete type de deponse');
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
