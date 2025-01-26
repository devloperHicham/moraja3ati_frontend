import { HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import Swal from 'sweetalert2';
import { NgxSpinnerService } from 'ngx-spinner';
import { Observable, of, throwError } from 'rxjs';

const access_token = localStorage.getItem('access_token');

@Injectable({
  providedIn: 'root',
})
export class ConfigService {
  public readonly URL_API = 'http://127.0.0.1:8001/api/';
  public readonly URL_FILE = 'http://127.0.0.1:8001/';

  public readonly ENDPOINTS = {
    levels: 'levels',
    groupes: 'groupes',
    activeGroups: 'grp-active',
    groupeLevels: 'groupes/{id}/level',
    groupeTeachers: 'groupes/{id}/teacher',
    matieres: 'matiers',
    cycles: 'cycles',
    schools: 'schools',
    typeDeponse: 'type-deponses',
    users: 'users',
    alertRetardPaiement: 'alert-retard-paiement',
    alertIncompletPaiement: 'alert-incomplet-paiement',
    headerPaiementStudents: 'header-paiement-students',
    refresh: 'refresh',
    home: 'home',
    editPassword: 'edit-password',
    credits: 'credits',
    deponses: 'deponses',
    absStudents: 'abs-students',
    downloadAbsentStudents: 'download-absent-students',
    affectStudents: 'affect-students',
    caisses: 'caisses',
    classes: 'classes',
    paiementStudents: 'paiement-students',
    rappels: 'rappels',
    students: 'students',
    grpLevels: 'grp-levels',
    downloadRapportpaiementStudents: 'download-rapportpaiement-students',
    downloadReceiptpaiementStudents: 'download-receiptpaiement-students',
    receiptPaiementStudents: 'receipt-paiement-students',
    deleteDetailpaiementStudents: 'delete-detailpaiement-students',
    showDetailpaiementStudents: 'show-detailpaiement-students',
    showRecupaiementStudents: 'show-recupaiement-students',
    showNoactivepaiementStudents: 'show-noactivepaiement-students',
    showPaiementStudents: 'show-paiement-students',
    activePaiementStudents: 'active-paiement-students',
    validePaiementStudents: 'valide-paiement-students/',
    absTeachers: 'abs-teachers',
    downloadAbsentTeachers: 'download-absent-teachers',
    affectTeachers : 'affect-teachers',
    teachers: 'teachers',
    grpTeachers: 'grp-teachers',
    grpLevel: 'grp-level',
    login:'auth/login',
  };
  constructor(private spinner: NgxSpinnerService) {}

  public httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + access_token,
    }),
  };

  public httpOptionLogins = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
    }),
  };
  public httpOptionPdfs = {
    headers: new HttpHeaders({
      'Content-Type': 'application/pdf',
      Authorization: 'Bearer ' + access_token,
    }),
    responseType: 'blob', // Définissez responseType en dehors de headers
  };
  public showErrorAlert(message: string): void {
    Swal.fire({
      position: 'top-end',
      icon: 'error',
      title: message,
      showConfirmButton: false,
      timer: 2000,
    });
    this.spinner.hide();
  }

  public showSuccessAlert(message: string): void {
    Swal.fire({
      position: 'top-end',
      icon: 'success',
      title: message,
      showConfirmButton: false,
      timer: 2000,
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

  public handleError<T>(operation = 'operation') {
    return (error: HttpErrorResponse): Observable<T> => {
        console.error(`${operation} failed: ${error.message}`);
        return throwError(() => new Error(error.message));
    };
  }
}

// Move the handleError function outside of the ConfigService class
export function handleError<T>(errorMessage: string, fallbackValue: T) {
  console.error(errorMessage); // Optionally log the error to a remote service
  return of(fallbackValue); // Return the fallback value
}