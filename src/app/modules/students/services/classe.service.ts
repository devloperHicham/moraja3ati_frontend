import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ConfigService } from '../../../services/config.service';
import { Observable } from 'rxjs';
import { Classe } from '../models/classe';

@Injectable({
  providedIn: 'root'
})
export class ClasseService {

  constructor(public http: HttpClient, private configService: ConfigService) { }

  getAll(): Observable<any> {
    return this.http.get(this.configService.URL_API + 'classes', this.configService.httpOptions);
  }

  show(id: any): Observable<any> {
    return this.http.get(this.configService.URL_API + 'classes/' + id, this.configService.httpOptions);
  }

  create(data: Classe): Observable<any> {
    return this.http.post(this.configService.URL_API + 'classes', data, this.configService.httpOptions);
  }

  update(id:any, data: Classe): Observable<any> {
    return this.http.put(this.configService.URL_API + 'classes/' + id, data, this.configService.httpOptions);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(this.configService.URL_API + 'classes/' + id, this.configService.httpOptions);
  }
}

