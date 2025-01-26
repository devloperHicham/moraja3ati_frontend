import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { ConfigService } from '../../../services/config.service';
import { ApiResponse } from '../../../model/api-response';
import { AffectStudent } from '../models/affect-student';
import { AffectData } from '../models/affect-data';

@Injectable({
  providedIn: 'root',
})
export class AffectStudentService {
  private readonly url = `${this.configService.URL_API}${this.configService.ENDPOINTS.affectStudents}`;
  private readonly urlLevel = `${this.configService.URL_API}${this.configService.ENDPOINTS.grpLevels}`;

  constructor(
    private http: HttpClient,
    private configService: ConfigService,
  ) {}

  /**
   * Fetch details of a single affected student by ID.
   * @param id - The ID of the affected student.
   */
  show(id: number): Observable<AffectData | null> {
    const urls = `${this.url}/${id}`;
    return this.http
      .get<ApiResponse<AffectData>>(urls, this.configService.httpOptions)
      .pipe(
        map((response) => response.data || null),
        catchError(this.configService.handleError<AffectData>('getAll')),
      );
  }
  /**
   * Create a new affected student entry.
   * @param data - Data for the new affected student.
   */
  create(data: AffectStudent): Observable<ApiResponse<void>> {
    return this.http
      .post<ApiResponse<void>>(this.url, data, this.configService.httpOptions)
      .pipe(
        catchError(() => {
          console.error('Error creating affected student.');
          return of({
            success: false,
            message: 'Failed to create affected student.',
          } as ApiResponse<void>);
        }),
      );
  }
}
