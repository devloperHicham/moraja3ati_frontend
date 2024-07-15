import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ConfigService } from '../../../services/config.service';
import { Observable } from 'rxjs';
import { Level } from '../models/level';

@Injectable({
  providedIn: 'root'
})
export class LevelService {

  constructor(public http: HttpClient, private configService: ConfigService) { }

  getAll(): Observable<any> {
    return this.http.get(this.configService.URL_API + 'levels', this.configService.httpOptions);
  }

  show(id: any): Observable<any> {
    return this.http.get(this.configService.URL_API + 'levels/' + id, this.configService.httpOptions);
  }

  create(data: Level): Observable<any> {
    return this.http.post(this.configService.URL_API + 'levels', data, this.configService.httpOptions);
  }

  update(id:any, data: Level): Observable<any> {
    return this.http.put(this.configService.URL_API + 'levels/' + id, data, this.configService.httpOptions);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(this.configService.URL_API + 'levels/' + id, this.configService.httpOptions);
  }
}
