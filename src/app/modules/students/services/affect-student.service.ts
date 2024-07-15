import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ConfigService } from '../../../services/config.service';
import { Observable } from 'rxjs';
import { AffectStudent } from '../models/affect-student';

@Injectable({
  providedIn: 'root'
})
export class AffectStudentService {

  constructor(public http: HttpClient, private configService: ConfigService) { }

  getAll(): Observable<any> {
    return this.http.get(this.configService.URL_API + 'affect-students', this.configService.httpOptions);
  }

  show(id: any): Observable<any> {
    return this.http.get(this.configService.URL_API + 'affect-students/' + id, this.configService.httpOptions);
  }

  create(data: AffectStudent): Observable<any> {
    return this.http.post(this.configService.URL_API + 'affect-students', data, this.configService.httpOptions);
  }

  update(id:any, data: AffectStudent): Observable<any> {
    return this.http.put(this.configService.URL_API + 'affect-students/' + id, data, this.configService.httpOptions);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(this.configService.URL_API + 'affect-students/' + id, this.configService.httpOptions);
  }

  level(id: any): Observable<any> {
    return this.http.get(this.configService.URL_API + 'grp-levels/' + id, this.configService.httpOptions);
  }
}

