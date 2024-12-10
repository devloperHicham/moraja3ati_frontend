import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ConfigService } from '../../../services/config.service';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { PayStudent } from '../models/pay-student';
import { ApiResponse } from '../../../model/api-response';

@Injectable({
  providedIn: 'root',
})
export class PayStudentService {
  private readonly url = `${this.configService.URL_API}${this.configService.ENDPOINTS.paiementStudents}`;

  constructor(
    private http: HttpClient,
    private configService: ConfigService,
  ) {}

  /**
   * Fetch all paiement-students records.
   */
  getAll(id: number): Observable<PayStudent[]> {
    const urls = `${this.url}/${id}`;
    return this.http
      .get<ApiResponse<PayStudent[]>>(urls, this.configService.httpOptions)
      .pipe(
        map((response) => response.data || []),
        catchError(() => {
          console.error('Error fetching paiement-students.');
          return of([]);
        }),
      );
  }

  /**
   * Fetch paiement-student details by ID.
   * @param id - The ID of the paiement-student to fetch.
   */
  show(id: number): Observable<PayStudent | null> {
    const url = `${this.url}/${id}`;
    return this.http
      .get<ApiResponse<PayStudent>>(url, this.configService.httpOptions)
      .pipe(
        map((response) => response.data || null),
        catchError(() => {
          console.error('Error fetching paiement-student details.');
          return of(null);
        }),
      );
  }

  /**
   * Create a new paiement-student.
   * @param data - The data for the new paiement-student.
   */
  create(data: PayStudent): Observable<ApiResponse<void>> {
    return this.http
      .post<ApiResponse<void>>(this.url, data, this.configService.httpOptions)
      .pipe(
        catchError(() => {
          console.error('Error creating paiement-student.');
          return of({
            success: false,
            message: 'Failed to create paiement-student.',
          } as ApiResponse<void>);
        }),
      );
  }

  /**
   * Update an existing paiement-student by ID.
   * @param id - The ID of the paiement-student to update.
   * @param data - The updated data for the paiement-student.
   */
  update(id: number, data: PayStudent): Observable<ApiResponse<void>> {
    const url = `${this.url}/${id}`;
    return this.http
      .put<ApiResponse<void>>(url, data, this.configService.httpOptions)
      .pipe(
        catchError(() => {
          console.error('Error updating paiement-student.');
          return of({
            success: false,
            message: 'Failed to update paiement-student.',
          } as ApiResponse<void>);
        }),
      );
  }

  /**
   * Delete a paiement-student by ID.
   * @param id - The ID of the paiement-student to delete.
   */
  delete(id: number): Observable<ApiResponse<void>> {
    const url = `${this.url}/${id}`;
    return this.http
      .delete<ApiResponse<void>>(url, this.configService.httpOptions)
      .pipe(
        catchError(() => {
          console.error('Error deleting paiement-student.');
          return of({
            success: false,
            message: 'Failed to delete paiement-student.',
          } as ApiResponse<void>);
        }),
      );
  }

  /**
   * Validate paiement for a specific student by ID.
   * @param id - The ID of the paiement to validate.
   */
  valide(id: number): Observable<ApiResponse<void>> {
    const url = `${this.configService.URL_API}${this.configService.ENDPOINTS.validePaiementStudents}${id}`;
    return this.http
      .post<ApiResponse<void>>(url, this.configService.httpOptions)
      .pipe(
        catchError(() => {
          return of({
            success: false,
            message: 'Failed to validate paiement.',
          } as ApiResponse<void>);
        }),
      );
  }

  /**
   * Activate paiement for a student by ID.
   * @param id - The ID of the paiement to activate.
   */
  active(id: number): Observable<ApiResponse<void>> {
    const url = `${this.configService.URL_API}${this.configService.ENDPOINTS.activePaiementStudents}${id}`;
    return this.http
      .post<ApiResponse<void>>(url, this.configService.httpOptions)
      .pipe(
        catchError(() => {
          return of({
            success: false,
            message: 'Failed to activate paiement.',
          } as ApiResponse<void>);
        }),
      );
  }

  /**
   * Fetch paiement details for a student by ID.
   * @param id - The student ID for which to fetch paiement details.
   */
  showPaiement(id: number): Observable<PayStudent | null> {
    const url = `${this.configService.URL_API}${this.configService.ENDPOINTS.showPaiementStudents}${id}`;
    return this.http
      .get<ApiResponse<PayStudent>>(url, this.configService.httpOptions)
      .pipe(
        map((response) => {
          if (!response.data) {
            throw new Error('Paiement data not found');
          }
          return response.data;
        }),
        catchError(() => {
          console.error('Error fetching paiement.');
          return of(null); // Return null in case of error
        }),
      );
  }

  /**
   * Fetch non-active paiement details for a student by ID.
   * @param id - The student ID for which to fetch non-active paiement details.
   */
  showNotActivePaiement(id: number): Observable<PayStudent[]> {
    const url = `${this.configService.URL_API}${this.configService.ENDPOINTS.showNoactivepaiementStudents}${id}`;
    return this.http
      .get<ApiResponse<PayStudent[]>>(url, this.configService.httpOptions)
      .pipe(
        map((response) => response.data || []),
        catchError(() => {
          console.error('Error fetching non-active paiement.');
          return of([]); // Return null in case of error
        }),
      );
  }

  /**
   * Fetch the receipt for a student's paiement by ID.
   * @param id - The student ID for which to fetch the receipt.
   */
  showRecuPaiement(id: number): Observable<PayStudent[]> {
    const urls = `${this.configService.URL_API}${this.configService.ENDPOINTS.showRecupaiementStudents}${id}`;
    return this.http
      .get<ApiResponse<PayStudent[]>>(urls, this.configService.httpOptions)
      .pipe(
        map((response) => response.data || []),
        catchError(() => {
          console.error('Error fetching paiement-students.');
          return of([]);
        }),
      );
  }
  /**
   * Fetch detailed paiement information for a student by ID.
   * @param id - The student ID for which to fetch detailed paiement information.
   */
  showDetailPaiement(id: number): Observable<PayStudent | null> {
    const url = `${this.configService.URL_API}${this.configService.ENDPOINTS.showDetailpaiementStudents}${id}`;
    return this.http
      .get<ApiResponse<PayStudent>>(url, this.configService.httpOptions)
      .pipe(
        map((response) => {
          if (!response.data) {
            throw new Error('Detailed paiement data not found');
          }
          return response.data;
        }),
        catchError(() => {
          console.error('Error fetching detailed paiement.');
          return of(null); // Return null in case of error
        }),
      );
  }

  /**
   * Delete detailed paiement for a student by ID.
   * @param id - The student ID for which to delete detailed paiement.
   */
  deleteDetailPayments(id: number): Observable<PayStudent | null> {
    const url = `${this.configService.URL_API}${this.configService.ENDPOINTS.deleteDetailpaiementStudents}${id}`;
    return this.http
      .delete<ApiResponse<PayStudent>>(url, this.configService.httpOptions)
      .pipe(
        map((response) => {
          if (!response.data) {
            throw new Error('Failed to delete detailed paiement');
          }
          return response.data;
        }),
        catchError(() => {
          console.error('Error deleting detailed paiement.');
          return of(null); // Return null in case of error
        }),
      );
  }

  /**
   * Fetch receipt paiement for a student by ID.
   * @param id - The student ID for which to fetch the receipt paiement.
   */
  receiptPayments(id: number): Observable<PayStudent | null> {
    const url = `${this.configService.URL_API}${this.configService.ENDPOINTS.receiptPaiementStudents}${id}`;
    return this.http
      .get<ApiResponse<PayStudent>>(url, this.configService.httpOptions)
      .pipe(
        map((response) => {
          if (!response.data) {
            throw new Error('Receipt paiement data not found');
          }
          return response.data;
        }),
        catchError(() => {
          console.error('Error fetching receipt paiement.');
          return of(null); // Return null in case of error
        }),
      );
  }

  /**
   * Download receipt paiement for a student by ID.
   * @param id - The student ID for which to download the receipt.
   */
  downloadReceiptPayments(id: number): Observable<Blob | null> {
    const url = `${this.configService.URL_API}${this.configService.ENDPOINTS.downloadReceiptpaiementStudents}${id}`;
    return this.http
      .post<Blob>(
        url,
        {},
        {
          headers: new HttpHeaders({
            Authorization: 'Bearer ' + localStorage.getItem('access_token'),
          }),
          responseType: 'blob' as 'json',
        },
      )
      .pipe(
        catchError(() => {
          console.error('Error downloading receipt paiement.');
          return of(null); // Retourne null en cas d'erreur
        }),
      );
  }
}
