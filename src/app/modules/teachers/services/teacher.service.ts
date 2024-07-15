
import { Injectable } from '@angular/core';
import { ConfigService } from '../../../services/config.service';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class TeacherService {

  constructor(public http: HttpClient, private configService: ConfigService) { }

  getAll(): Observable<any> {
    return this.http.get(this.configService.URL_API + 'teachers', this.configService.httpOptions);
  }

  show(id: any): Observable<any> {
    return this.http.get(this.configService.URL_API + 'teachers/' + id, this.configService.httpOptions);
  }

  create(data: FormData): Observable<any> {
    //in form-data don't need to use httpOptions because FormData inculed 'Content-Type'
    return this.http.post(this.configService.URL_API + 'teachers', data);
  }

  update(id: any, data: FormData): Observable<any> {
    //this working when use form-data to send files because can't upadet using method put or patch but this method is good for updating form-data
    return this.http.post(this.configService.URL_API + 'teachers/' + id + '?_method=PUT', data);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(this.configService.URL_API + 'teachers/' + id, this.configService.httpOptions);
  }

  affectTeachers(id: any): Observable<any> {
    return this.http.get(this.configService.URL_API + 'affect-teachers/' + id, this.configService.httpOptions);
  }
}
