import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ConfigService } from '../../../services/config.service';
import { Observable } from 'rxjs';
import { School } from '../models/school';

@Injectable({
  providedIn: 'root'
})
export class SchoolService {

  constructor(public http: HttpClient, private configService: ConfigService) { }

  getAll(): Observable<any> {
    return this.http.get(this.configService.URL_API + 'schools', this.configService.httpOptions);
  }

  show(id: any): Observable<any> {
    return this.http.get(this.configService.URL_API + 'schools/' + id, this.configService.httpOptions);
  }

  create(data: School): Observable<any> {
    return this.http.post(this.configService.URL_API + 'schools', data, this.configService.httpOptions);
  }

  update(id:any, data: School): Observable<any> {
    return this.http.put(this.configService.URL_API + 'schools/' + id, data, this.configService.httpOptions);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(this.configService.URL_API + 'schools/' + id, this.configService.httpOptions);
  }
}
