import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ConfigService } from '../../../services/config.service';
import { Observable } from 'rxjs';
import { User } from '../model/user';
import { EditPassword } from '../model/edit-password';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(public http: HttpClient, private configService: ConfigService) { }

  getAll(): Observable<any> {
    return this.http.get(this.configService.URL_API + 'users', this.configService.httpOptions);
  }

  show(id: any): Observable<any> {
    return this.http.get(this.configService.URL_API + 'users/' + id, this.configService.httpOptions);
  }

  create(data: User): Observable<any> {
    return this.http.post(this.configService.URL_API + 'users', data, this.configService.httpOptions);
  }

  update(id:any, data: User): Observable<any> {
    return this.http.put(this.configService.URL_API + 'users/' + id, data, this.configService.httpOptions);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(this.configService.URL_API + 'users/' + id, this.configService.httpOptions);
  }

  editPassword(data: EditPassword): Observable<any> {
    return this.http.post(this.configService.URL_API + 'edit-password', data, this.configService.httpOptions);
  }
}

