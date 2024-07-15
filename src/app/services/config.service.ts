import { HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import Swal from 'sweetalert2';
import { NgxSpinnerService } from 'ngx-spinner';

const AUTH_API = 'http://localhost:8000/api/';
const URL_FILE = 'http://localhost:8000/';
const access_token = localStorage.getItem('access_token');

@Injectable({
  providedIn: 'root'
})
export class ConfigService {
  
  public URL_API = 'http://localhost:8000/api/';
  public URL_FILE = 'http://localhost:8000/';

  constructor( private spinner: NgxSpinnerService) { }

  public httpOptions = {
    headers: new HttpHeaders({ 
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + access_token,
    })
  };
  public httpOptionLogins = {
    headers: new HttpHeaders({ 
      'Content-Type': 'application/json'
    })
  };
 public httpOptionPdfs = {
    headers: new HttpHeaders({
      'Content-Type': 'application/pdf',
      'Authorization': 'Bearer ' + access_token
    }),
    responseType: 'blob' // Définissez responseType en dehors de headers
  };
  public showErrorAlert(message: string): void {
    Swal.fire({
      position: 'top-end',
      icon: 'error',
      title: message,
      showConfirmButton: false,
      timer: 1500
    });
    this.spinner.hide();
  }

  public showSuccessAlert(message: string): void {
    Swal.fire({
      position: 'top-end',
      icon: 'success',
      title: message,
      showConfirmButton: false,
      timer: 1500
    });
    this.spinner.hide();
  }

  // Function to get today's date in the format YYYY-MM-DD
  getTodayDate(): string {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
}
