import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  private groupeId!: number;
  private date!: string;

  setGroupeId(id: number) {
    this.groupeId = id;
  }

  getGroupeId(): number {
    return this.groupeId;
  }

  setDate(date: string) {
    this.date = date;
  }

  getDate(): string {
    return this.date;
  }
}
