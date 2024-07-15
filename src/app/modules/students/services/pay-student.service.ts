import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ConfigService } from '../../../services/config.service';
import { Observable } from 'rxjs';
import { PayStudent } from '../models/pay-student';

@Injectable({
  providedIn: 'root'
})
export class PayStudentService {

  constructor(public http: HttpClient, private configService: ConfigService) { }

  getAll(): Observable<any> {
    return this.http.get(this.configService.URL_API + 'paiement-students', this.configService.httpOptions);
  }

  show(id: any): Observable<any> {
    return this.http.get(this.configService.URL_API + 'paiement-students/' + id, this.configService.httpOptions);
  }

  create(data: PayStudent): Observable<any> {
    return this.http.post(this.configService.URL_API + 'paiement-students', data, this.configService.httpOptions);
  }

  update(id: any, data: PayStudent): Observable<any> {
    return this.http.put(this.configService.URL_API + 'paiement-students/' + id, data, this.configService.httpOptions);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(this.configService.URL_API + 'paiement-students/' + id, this.configService.httpOptions);
  }

  valide(id: any): Observable<any> {
    return this.http.post(this.configService.URL_API + 'valide-paiement-students/' + id, this.configService.httpOptions);
  }

  active(id: number): Observable<any> {
    return this.http.post(this.configService.URL_API + 'active-paiement-students/' + id, this.configService.httpOptions);
  }

  showPaiement(id: any): Observable<any> {
    return this.http.get(this.configService.URL_API + 'show-paiement-students/' + id, this.configService.httpOptions);
  }

  showNotActivePaiement(id: any): Observable<any> {
    return this.http.get(this.configService.URL_API + 'show-noactivepaiement-students/' + id, this.configService.httpOptions);
  }

  showRecuPaiement(id: any): Observable<any> {
    return this.http.get(this.configService.URL_API + 'show-recupaiement-students/' + id, this.configService.httpOptions);
  }

  showDetalPaiement(id: any): Observable<any> {
    return this.http.get(this.configService.URL_API + 'show-detailpaiement-students/' + id, this.configService.httpOptions);
  }

  delateDetailpayments(id: number): Observable<any> {
    return this.http.delete(this.configService.URL_API + 'delete-detailpaiement-students/' + id, this.configService.httpOptions);
  }

  receiptpayments(id: number): Observable<any> {
    return this.http.get(this.configService.URL_API + 'receipt-paiement-students/' + id, this.configService.httpOptions);
  }

  downloadReceiptpayments(id: number): Observable<Blob> {
    return this.http.post(this.configService.URL_API + 'download-receiptpaiement-students/' + id, {}, {
      headers: new HttpHeaders({
        'Authorization': 'Bearer ' + localStorage.getItem('access_token')
      }),
      responseType: 'blob'
    });
  }
}

