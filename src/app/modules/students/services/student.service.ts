import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ConfigService } from '../../../services/config.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  constructor(public http: HttpClient, private configService: ConfigService) { }

  getAll(): Observable<any> {
    return this.http.get(this.configService.URL_API + 'students', this.configService.httpOptions);
  }

  show(id: any): Observable<any> {
    return this.http.get(this.configService.URL_API + 'students/' + id, this.configService.httpOptions);
  }

  create(data: FormData): Observable<any> {
    //in form-data don't need to use httpOptions because FormData inculed 'Content-Type'
    return this.http.post(this.configService.URL_API + 'students', data);
  }

  update(id: any, data: FormData): Observable<any> {
    //this working when use form-data to send files because can't upadet using method put or patch but this method is good for updating form-data
    return this.http.post(this.configService.URL_API + 'students/' + id + '?_method=PUT', data);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(this.configService.URL_API + 'students/' + id, this.configService.httpOptions);
  }

  showMatiers(id: number): Observable<any> {
    return this.http.get(this.configService.URL_API + 'students/' + id, this.configService.httpOptions);
  }
}
