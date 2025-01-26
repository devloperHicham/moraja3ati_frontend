import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ConfigService } from '../../../services/config.service';
import { Observable, of } from 'rxjs';
import { Groupe } from '../models/groupe';
import { Level } from '../models/level';
import { ApiResponse } from '../../../model/api-response';
import { catchError, map } from 'rxjs/operators';
import { handleError } from '../../../services/config.service'; // Adjust the import path
import { AffectTeacher } from '../../teachers/models/affect-teacher';

@Injectable({
  providedIn: 'root',
})
export class GroupeService {
  private readonly url = `${this.configService.URL_API}${this.configService.ENDPOINTS.groupes}`;

  constructor(
    private http: HttpClient,
    private configService: ConfigService,
  ) {}

  /**
   * Fetch all groups.
   * @returns Observable<Groupe[]>
   */
  getAll(): Observable<Groupe[]> {
    return this.http
      .get<ApiResponse<Groupe[]>>(this.url, this.configService.httpOptions)
      .pipe(
        map((response) => response.data || []),
        catchError(() => handleError('Error fetching groups.', [])),
      );
  }

  /**
   * Fetch all active groups.
   * @returns Observable<Groupe[]>
   */
  getActiveGrp(): Observable<Groupe[]> {
    const url = `${this.configService.URL_API}${this.configService.ENDPOINTS.activeGroups}`;
    return this.http
      .get<ApiResponse<Groupe[]>>(url, this.configService.httpOptions)
      .pipe(
        map((response) => response.data || []),
        catchError(() => handleError('Error fetching active groups.', [])),
      );
  }

  /**
   * Fetch a single group by ID.
   * @param id - Group ID
   * @returns Observable<Groupe>
   */
  show(id: number): Observable<Groupe | null> {
    const url = `${this.url}/${id}`;
    return this.http
      .get<ApiResponse<Groupe>>(url, this.configService.httpOptions)
      .pipe(
        map((response) => response.data || null),
        catchError(() => handleError('Error fetching group.', null)),
      );
  }

  /**
   * Create a new group.
   * @param data - Group data
   * @returns Observable<ApiResponse<void>>
   */
  create(data: Groupe): Observable<ApiResponse<void>> {
    return this.http
      .post<ApiResponse<void>>(this.url, data, this.configService.httpOptions)
      .pipe(
        map((response) => {
          if (!response.success) {
            throw new Error('Failed to create groupe');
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
   * Update an existing group.
   * @param id - Group ID
   * @param data - Updated group data
   * @returns Observable<ApiResponse<void>>
   */
  update(id: number, data: Groupe): Observable<ApiResponse<void>> {
    const url = `${this.url}/${id}`;
    return this.http
      .put<ApiResponse<void>>(url, data, this.configService.httpOptions)
      .pipe(
        map((response) => {
          if (!response.success) {
            throw new Error('Failed to update groupe');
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
   * Delete a group by ID.
   * @param id - Group ID
   * @returns Observable<ApiResponse<void>>
   */
  delete(id: number): Observable<ApiResponse<void>> {
    const url = `${this.url}/${id}`;
    return this.http
      .delete<ApiResponse<void>>(url, this.configService.httpOptions)
      .pipe(
        map((response) => {
          if (!response.success) {
            throw new Error('Failed to delete groupe');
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
   * Fetch the level associated with a group.
   * @param id - Group ID
   * @returns Observable<Level>
   */
  level(id: number): Observable<Level[] | null> {
    const url = `${this.configService.URL_API}${this.configService.ENDPOINTS.grpLevels}/${id}`;
    return this.http
      .get<ApiResponse<Level[]>>(url, this.configService.httpOptions)
      .pipe(
        map((response) => response.data || null),
        catchError(() => handleError('Level data not found', null)),
      );
  }

  /**
   * Fetch the teacher associated with a group.
   * @param id - Group ID
   * @returns Observable<Teacher>
   */
  teacher(id: number): Observable<AffectTeacher[] | null> {
    const url = `${this.configService.URL_API}${this.configService.ENDPOINTS.grpTeachers}/${id}`;
    return this.http
      .get<ApiResponse<AffectTeacher[]>>(url, this.configService.httpOptions)
      .pipe(
        map((response) => response.data || null),
        catchError(() => handleError('Teacher data not found', null)),
      );
  }
}
