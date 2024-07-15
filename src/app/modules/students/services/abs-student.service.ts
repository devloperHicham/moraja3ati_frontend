import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ConfigService } from '../../../services/config.service';
import { Observable, catchError } from 'rxjs';
import { AbsStudent } from '../models/abs-student';

@Injectable({
  providedIn: 'root'
})
export class AbsStudentService {

  constructor(public http: HttpClient, private configService: ConfigService) { }

  getAll(): Observable<any> {
    return this.http.get(this.configService.URL_API + 'abs-students', this.configService.httpOptions);
  }

  show(id: any): Observable<any> {
    return this.http.get(this.configService.URL_API + 'abs-students/' + id, this.configService.httpOptions);
  }

  create(data: AbsStudent): Observable<any> {
    return this.http.post(this.configService.URL_API + 'abs-students', data, this.configService.httpOptions);
  }

  update(id:any, data: AbsStudent): Observable<any> {
    return this.http.put(this.configService.URL_API + 'abs-students/' + id, data, this.configService.httpOptions);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(this.configService.URL_API + 'abs-students/' + id, this.configService.httpOptions);
  }

  downloadExcel(groupe: number, date: string): Observable<Blob> {
    return this.http.post(this.configService.URL_API + 'download-absent-students', {groupe_id: groupe, date: date}, {
      headers: new HttpHeaders({
        'Authorization': 'Bearer ' + localStorage.getItem('access_token')
      }),
      responseType: 'blob'
    });
  }
}

