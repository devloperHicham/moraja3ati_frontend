import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ConfigService } from '../../../services/config.service';
import { Observable } from 'rxjs';
import { Matiere } from '../models/matiere';

@Injectable({
  providedIn: 'root'
})
export class MatiereService {

  constructor(public http: HttpClient, private configService: ConfigService) { }

  getAll(): Observable<any> {
    return this.http.get(this.configService.URL_API + 'matiers', this.configService.httpOptions);
  }

  show(id: any): Observable<any> {
    return this.http.get(this.configService.URL_API + 'matiers/' + id, this.configService.httpOptions);
  }

  create(data: Matiere): Observable<any> {
    return this.http.post(this.configService.URL_API + 'matiers', data, this.configService.httpOptions);
  }

  update(id:any, data: Matiere): Observable<any> {
    return this.http.put(this.configService.URL_API + 'matiers/' + id, data, this.configService.httpOptions);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(this.configService.URL_API + 'matiers/' + id, this.configService.httpOptions);
  }
}
