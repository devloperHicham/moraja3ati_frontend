import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ConfigService } from './config.service';

@Injectable({
  providedIn: 'root'
})
export class AlertService {


  constructor(public http: HttpClient, private configService: ConfigService) { }

  getRetardPaiement(): Observable<any> {
    return this.http.get(this.configService.URL_API + 'alert-retard-paiement', this.configService.httpOptions);
  }

  getIncompletPaiement(): Observable<any> {
    return this.http.get(this.configService.URL_API + 'alert-incomplet-paiement', this.configService.httpOptions);
  }

  show(id: any): Observable<any> {
    return this.http.get(this.configService.URL_API + 'cycles/' + id, this.configService.httpOptions);
  }
}


