import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ConfigService } from '../../../services/config.service';
import { Observable } from 'rxjs';
import { TypeDeponse } from '../models/type-deponse';

@Injectable({
  providedIn: 'root'
})
export class TypeDeponseService {

  constructor(public http: HttpClient, private configService: ConfigService) { }

  getAll(): Observable<any> {
    return this.http.get(this.configService.URL_API + 'type-deponses', this.configService.httpOptions);
  }

  show(id: any): Observable<any> {
    return this.http.get(this.configService.URL_API + 'type-deponses/' + id, this.configService.httpOptions);
  }

  create(data: TypeDeponse): Observable<any> {
    return this.http.post(this.configService.URL_API + 'type-deponses', data, this.configService.httpOptions);
  }

  update(id:any, data: TypeDeponse): Observable<any> {
    return this.http.put(this.configService.URL_API + 'type-deponses/' + id, data, this.configService.httpOptions);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(this.configService.URL_API + 'type-deponses/' + id, this.configService.httpOptions);
  }
}
