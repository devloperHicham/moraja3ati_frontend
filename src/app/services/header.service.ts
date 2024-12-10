import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, Observable, of } from 'rxjs';
import { ConfigService } from './config.service';
import { ApiResponse } from '../model/api-response';
import { Header } from '../model/header';

@Injectable({
  providedIn: 'root',
})
export class HeaderService {
  private readonly url = `${this.configService.URL_API}${this.configService.ENDPOINTS.headerPaiementStudents}`;

  constructor(
    private http: HttpClient,
    private configService: ConfigService,
  ) {}

  getAll(): Observable<Header | null> {
    return this.http
      .get<ApiResponse<Header>>(this.url, this.configService.httpOptions)
      .pipe(
        map((response) => response.data || null),
        catchError(() => {
          console.error('Error fetching data');
          return of(null); // Return an empty array on error
        }),
      );
  }
}
