import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ConfigService } from '../../../services/config.service';
import { Observable } from 'rxjs';
import { PayStudent } from '../models/pay-student';

@Injectable({
  providedIn: 'root'
})
export class CaisseService {

  constructor(public http: HttpClient, private configService: ConfigService) { }

  getAll(): Observable<any> {
    return this.http.get(this.configService.URL_API + 'caisses', this.configService.httpOptions);
  }

  show(): Observable<any> {
    return this.http.get(this.configService.URL_API + 'caisses/1', this.configService.httpOptions);
  }

  create(data: PayStudent): Observable<any> {
    return this.http.post(this.configService.URL_API + 'caisses', data, this.configService.httpOptions);
  }

  update(id:any, data: PayStudent): Observable<any> {
    return this.http.put(this.configService.URL_API + 'caisses/' + id, data, this.configService.httpOptions);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(this.configService.URL_API + 'caisses/' + id, this.configService.httpOptions);
  }

  downloadRapport(): Observable<Blob> {
    return this.http.post(this.configService.URL_API + 'download-rapportpaiement-students', {}, {
      headers: new HttpHeaders({
        'Authorization': 'Bearer ' + localStorage.getItem('access_token')
      }),
      responseType: 'blob'
    });
  }
}

