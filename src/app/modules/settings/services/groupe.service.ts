import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ConfigService } from '../../../services/config.service';
import { Observable } from 'rxjs';
import { Groupe } from '../models/groupe';

@Injectable({
  providedIn: 'root'
})
export class GroupeService {

  constructor(public http: HttpClient, private configService: ConfigService) { }

  getAll(): Observable<any> {
    return this.http.get(this.configService.URL_API + 'groupes', this.configService.httpOptions);
  }
  getActiveGrp(): Observable<any> {
    return this.http.get(this.configService.URL_API + 'grp-active', this.configService.httpOptions);
  }
  show(id: any): Observable<any> {
    return this.http.get(this.configService.URL_API + 'groupes/' + id, this.configService.httpOptions);
  }

  create(data: Groupe): Observable<any> {
    return this.http.post(this.configService.URL_API + 'groupes', data, this.configService.httpOptions);
  }

  update(id: any, data: Groupe): Observable<any> {
    return this.http.put(this.configService.URL_API + 'groupes/' + id, data, this.configService.httpOptions);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(this.configService.URL_API + 'groupes/' + id, this.configService.httpOptions);
  }

  level(id: any): Observable<any> {
    return this.http.get(this.configService.URL_API + 'grp-levels/' + id, this.configService.httpOptions);
  }

  teacher(id: any): Observable<any> {
    return this.http.get(this.configService.URL_API + 'grp-teachers/' + id, this.configService.httpOptions);
  }
}

