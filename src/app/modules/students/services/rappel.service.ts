import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ConfigService } from '../../../services/config.service';
import { Observable } from 'rxjs';
import { Rappel } from '../models/rappel';

@Injectable({
  providedIn: 'root'
})
export class RappelService {

  constructor(public http: HttpClient, private configService: ConfigService) { }

  getAll(): Observable<any> {
    return this.http.get(this.configService.URL_API + 'rappels', this.configService.httpOptions);
  }

  show(id: any): Observable<any> {
    return this.http.get(this.configService.URL_API + 'rappels/' + id, this.configService.httpOptions);
  }

  create(data: Rappel): Observable<any> {
    return this.http.post(this.configService.URL_API + 'rappels', data, this.configService.httpOptions);
  }

  update(id:any, data: Rappel): Observable<any> {
    return this.http.put(this.configService.URL_API + 'rappels/' + id, data, this.configService.httpOptions);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(this.configService.URL_API + 'rappels/' + id, this.configService.httpOptions);
  }
}

