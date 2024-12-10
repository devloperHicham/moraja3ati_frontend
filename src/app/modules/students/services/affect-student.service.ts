import { HttpClient} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { ConfigService } from '../../../services/config.service';
import { ApiResponse } from '../../../model/api-response';
import { AffectStudent } from '../models/affect-student';
import { Level } from '../../settings/models/level';

@Injectable({
  providedIn: 'root',
})
export class AffectStudentService {
  private readonly url = `${this.configService.URL_API}${this.configService.ENDPOINTS.affectStudents}`;
  private readonly urlLevel = `${this.configService.URL_API}${this.configService.ENDPOINTS.grpLevels}`;

  constructor(private http: HttpClient, private configService: ConfigService) {}

  /**
   * Fetch all affected students.
   */
  getAll(): Observable<AffectStudent[]> {
    return this.http
      .get<ApiResponse<AffectStudent[]>>(this.url, this.configService.httpOptions)
      .pipe(
        map((response) => response.data || []),
        catchError(() => {
          console.error('Error fetching affected students.');
          return of([]);
        })
      );
  }

  /**
   * Fetch details of a single affected student by ID.
   * @param id - The ID of the affected student.
   */
  show(id: number): Observable<AffectStudent[]> {
    const url = `${this.url}/${id}`;
    return this.http
      .get<ApiResponse<AffectStudent[]>>(url, this.configService.httpOptions)
      .pipe(
        map((response) => response.data || []),
        catchError(() => {
          console.error('Error fetching affected student.');
          return of([]);
        })
      );
  }
  /**
   * Create a new affected student entry.
   * @param data - Data for the new affected student.
   */
  create(data: AffectStudent): Observable<ApiResponse<void>> {
    return this.http.post<ApiResponse<void>>(this.url, data, this.configService.httpOptions).pipe(
      catchError(() => {
        console.error('Error creating affected student.');
        return of({
          success: false,
          message: 'Failed to create affected student.',
        } as ApiResponse<void>);
      })
    );
  }

  /**
   * Update an existing affected student entry.
   * @param id - The ID of the affected student to update.
   * @param data - Updated data for the affected student.
   */
  update(id: number, data: AffectStudent): Observable<ApiResponse<void>> {
    const url = `${this.url}/${id}`;
    return this.http.put<ApiResponse<void>>(url, data, this.configService.httpOptions).pipe(
      catchError(() => {
        console.error('Error updating affected student.');
        return of({
          success: false,
          message: 'Failed to update affected student.',
        } as ApiResponse<void>);
      })
    );
  }

  /**
   * Delete an affected student entry by ID.
   * @param id - The ID of the affected student to delete.
   */
  delete(id: number): Observable<ApiResponse<void>> {
    const url = `${this.url}/${id}`;
    return this.http.delete<ApiResponse<void>>(url, this.configService.httpOptions).pipe(
      catchError(() => {
        console.error('Error deleting affected student.');
        return of({
          success: false,
          message: 'Failed to delete affected student.',
        } as ApiResponse<void>);
      })
    );
  }

  /**
   * Fetch level information by group ID.
   * @param id - The ID of the group.
   */
  level(id: number): Observable<Level[]> {
    const url = `${this.urlLevel}/${id}`;
    return this.http.get<ApiResponse<Level[]>>(url, this.configService.httpOptions).pipe(
      map((response) => response.data || []),
      catchError(() => {
        console.error('Error fetching group levels.');
        return of([]);
      })
    );
  }
}
