import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, Observable, of } from 'rxjs';
import { ConfigService } from './config.service';
import { ApiResponse } from '../model/api-response';
import { DashboardData } from '../model/dashboard-data';

@Injectable({
  providedIn: 'root',
})
export class HomeService {
  private readonly url = `${this.configService.URL_API}${this.configService.ENDPOINTS.home}`;

  constructor(
    private http: HttpClient,
    private configService: ConfigService,
  ) {}

  getAll(): Observable<DashboardData | null> {
    return this.http
      .get<ApiResponse<DashboardData>>(this.url, this.configService.httpOptions)
      .pipe(
        map((response) => {
          if (!response.data) {
            throw new Error('DashboardData not found');
          }
          return response.data;
        }),
        catchError(() => {
          console.error('Error fetching DashboardData.');
          return of(null); // Return null in case of error
        }),
      );
  }
}
