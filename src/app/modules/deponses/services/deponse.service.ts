import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ConfigService } from '../../../services/config.service';
import { Observable } from 'rxjs';
import { Deponse } from '../models/deponse';

@Injectable({
  providedIn: 'root'
})
export class DeponseService {

  constructor(public http: HttpClient, private configService: ConfigService) { }

  getAll(): Observable<any> {
    return this.http.get(this.configService.URL_API + 'deponses', this.configService.httpOptions);
  }

  show(id: any): Observable<any> {
    return this.http.get(this.configService.URL_API + 'deponses/' + id, this.configService.httpOptions);
  }

  create(data: FormData): Observable<any> {
    //in form-data don't need to use httpOptions because FormData inculed 'Content-Type'
    return this.http.post(this.configService.URL_API + 'deponses', data);
  }

  update(id:any, data: FormData): Observable<any> {
    return this.http.put(this.configService.URL_API + 'deponses/' + id, data, this.configService.httpOptions);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(this.configService.URL_API + 'deponses/' + id, this.configService.httpOptions);
  }
}

