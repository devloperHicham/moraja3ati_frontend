import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ConfigService } from './config.service';

@Injectable({
  providedIn: 'root'
})
export class HomeService {

  constructor(public http: HttpClient, private configService: ConfigService) { }

  getAll(): Observable<any> {
    return this.http.get(this.configService.URL_API + 'home', this.configService.httpOptions);
  }

  show(): Observable<any> {
    return this.http.get(this.configService.URL_API + 'home', this.configService.httpOptions);
  }

}

