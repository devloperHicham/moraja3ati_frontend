import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ConfigService } from '../../../services/config.service';
import { Observable } from 'rxjs';
import { Credit } from '../models/credit';

@Injectable({
  providedIn: 'root'
})
export class CreditService {

  constructor(public http: HttpClient, private configService: ConfigService) { }

  getAll(): Observable<any> {
    return this.http.get(this.configService.URL_API + 'credits', this.configService.httpOptions);
  }

  show(id: any): Observable<any> {
    return this.http.get(this.configService.URL_API + 'credits/' + id, this.configService.httpOptions);
  }

  create(data: FormData): Observable<any> {
    //in form-data don't need to use httpOptions because FormData inculed 'Content-Type'
    return this.http.post(this.configService.URL_API + 'credits', data);
  }

  update(id: any, data: Credit): Observable<any> {
    return this.http.put(this.configService.URL_API + 'credits/' + id, data, this.configService.httpOptions);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(this.configService.URL_API + 'credits/' + id, this.configService.httpOptions);
  }
}

