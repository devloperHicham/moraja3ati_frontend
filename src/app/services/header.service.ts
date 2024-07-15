import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ConfigService } from './config.service';

@Injectable({
  providedIn: 'root'
})
export class HeaderService {


  constructor(public http: HttpClient, private configService: ConfigService) { }

  getAll(): Observable<any> {
    return this.http.get(this.configService.URL_API + 'header-paiement-students', this.configService.httpOptions);
  }

  show(id: any): Observable<any> {
    return this.http.get(this.configService.URL_API + 'cycles/' + id, this.configService.httpOptions);
  }
}


