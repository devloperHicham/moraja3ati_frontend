import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { ConfigService } from '../../../services/config.service';
import { ApiResponse } from '../../../model/api-response';
import { PayDetailStudent } from '../models/pay-detail-student';
import { Caisse } from '../models/caisse';

@Injectable({
  providedIn: 'root',
})
export class CaisseService {
  private readonly url = `${this.configService.URL_API}${this.configService.ENDPOINTS.caisses}`;

  constructor(
    private http: HttpClient,
    private configService: ConfigService,
  ) {}

  /**
   * Fetch all caisse records.
   */
  getAll(): Observable<Caisse | null> {
    return this.http
      .get<ApiResponse<Caisse>>(this.url, this.configService.httpOptions)
      .pipe(
        map((response) => response.data || null),
        catchError(() => {
          console.error('Error fetching caisse records.');
          return of(null);
        }),
      );
  }
  show(): Observable<PayDetailStudent[] | null> {
    const url = `${this.url}/1`; // i put 1 just for go to show in backend to get data from backend server and show to client server
    return this.http
      .get<ApiResponse<PayDetailStudent[]>>(url, this.configService.httpOptions)
      .pipe(
        map((response) => response.data || []),
        catchError(() => {
          console.error('Error fetching paiement-student details.');
          return of([]);
        }),
      );
  }
  /**
   * Download the payment report for students.
   */
  downloadRapport(): Observable<Blob> {
    const url = `${this.configService.URL_API}${this.configService.ENDPOINTS.downloadRapportpaiementStudents}`;
    const headers = new HttpHeaders({
      Authorization: `Bearer ${localStorage.getItem('access_token')}`,
    });

    return this.http.post(url, {}, { headers, responseType: 'blob' }).pipe(
      catchError(() => {
        console.error('Error downloading payment report.');
        return of(new Blob());
      }),
    );
  }
}
