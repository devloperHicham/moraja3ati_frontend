import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, Observable, of } from 'rxjs';
import { ConfigService } from './config.service';
import { ApiResponse } from '../model/api-response';
import { Cycle } from '../modules/settings/models/cycle';
import { PayStudent } from '../modules/students/models/pay-student';

@Injectable({
  providedIn: 'root',
})
export class AlertService {
  private readonly urlRetardPaiement = `${this.configService.URL_API}${this.configService.ENDPOINTS.alertRetardPaiement}`;
  private readonly urlIncomplePaiement = `${this.configService.URL_API}${this.configService.ENDPOINTS.alertIncompletPaiement}`;
  private readonly urlCycle = `${this.configService.URL_API}${this.configService.ENDPOINTS.cycles}`;

  constructor(
    private http: HttpClient,
    private configService: ConfigService,
  ) {}

  getRetardPaiement(): Observable<PayStudent[]> {
    return this.http
      .get<
        ApiResponse<PayStudent[]>
      >(this.urlRetardPaiement, this.configService.httpOptions)
      .pipe(
        map((response) => response.data || []),
        catchError(() => {
          console.error('Error fetching retard payment alerts:');
          return of([]); // Return an empty array on error
        }),
      );
  }

  getIncompletPaiement(): Observable<PayStudent[]> {
    return this.http
      .get<
        ApiResponse<PayStudent[]>
      >(this.urlIncomplePaiement, this.configService.httpOptions)
      .pipe(
        map((response) => response.data || []),
        catchError(() => {
          console.error('Error fetching payment delay alerts:');
          return of([]); // Return an empty array on error
        }),
      );
  }
  show(id: number): Observable<Cycle | null> {
    const url = `${this.urlCycle}/${id}`;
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
}
