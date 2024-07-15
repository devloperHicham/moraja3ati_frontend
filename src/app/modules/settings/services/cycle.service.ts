import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ConfigService } from '../../../services/config.service';
import { Observable } from 'rxjs';
import { Cycle } from '../models/cycle';

@Injectable({
  providedIn: 'root'
})
export class CycleService {

  constructor(public http: HttpClient, private configService: ConfigService) { }

  getAll(): Observable<any> {
    return this.http.get(this.configService.URL_API + 'cycles', this.configService.httpOptions);
  }

  show(id: any): Observable<any> {
    return this.http.get(this.configService.URL_API + 'cycles/' + id, this.configService.httpOptions);
  }

  create(data: Cycle): Observable<any> {
    return this.http.post(this.configService.URL_API + 'cycles', data, this.configService.httpOptions);
  }

  update(id:any, data: Cycle): Observable<any> {
    return this.http.put(this.configService.URL_API + 'cycles/' + id, data, this.configService.httpOptions);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(this.configService.URL_API + 'cycles/' + id, this.configService.httpOptions);
  }
}

