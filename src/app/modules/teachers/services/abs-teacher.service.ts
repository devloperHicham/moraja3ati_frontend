import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ConfigService } from '../../../services/config.service';
import { Observable, catchError } from 'rxjs';
import { AbsTeacher } from '../models/abs-teacher';

@Injectable({
  providedIn: 'root'
})
export class AbsTeacherService {

  constructor(public http: HttpClient, private configService: ConfigService) { }

  getAll(): Observable<any> {
    return this.http.get(this.configService.URL_API + 'abs-teachers', this.configService.httpOptions);
  }

  show(id: any): Observable<any> {
    return this.http.get(this.configService.URL_API + 'abs-teachers/' + id, this.configService.httpOptions);
  }

  create(data: AbsTeacher): Observable<any> {
    return this.http.post(this.configService.URL_API + 'abs-teachers', data, this.configService.httpOptions);
  }

  update(id:any, data: AbsTeacher): Observable<any> {
    return this.http.put(this.configService.URL_API + 'abs-teachers/' + id, data, this.configService.httpOptions);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(this.configService.URL_API + 'abs-teachers/' + id, this.configService.httpOptions);
  }

  downloadExcel(groupe: number, date: string): Observable<Blob> {
    return this.http.post(this.configService.URL_API + 'download-absent-teachers', {groupe_id: groupe, date: date}, {
      headers: new HttpHeaders({
        'Authorization': 'Bearer ' + localStorage.getItem('access_token')
      }),
      responseType: 'blob'
    });
  }
}

