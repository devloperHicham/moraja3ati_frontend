import { Component, ElementRef, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import DataTable from 'datatables.net-dt';
import { ConfigService } from '../../../../services/config.service';
import { PayStudentService } from '../../services/pay-student.service';
import { SharedModule } from '../../../../share/shared.model';
import { ClasseService } from '../../services/classe.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AbstractControl, FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-index-paiement-students',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './index-paiement-students.component.html',
  styleUrl: './index-paiement-students.component.css'
})
export class IndexPaiementStudentsComponent {

  id: string | null = null;
  dtOptions: any = {};
  paiements: any[] = [];
  paiement_details: any[] = [];
  paiement_not_actives: any[] = [];
  students: any | null = null;

  constructor(private modalService: NgbModal, private fb: FormBuilder, private classeService: ClasseService, private configService: ConfigService, private payStudentService: PayStudentService, private actRoute: ActivatedRoute, private router: Router, private spinner: NgxSpinnerService) { }

  ngOnInit(): void {
    this.id = this.actRoute.snapshot.paramMap.get('id');  //get id from route
    this.getData(); //this for display data
  }

  getData() {
    let id = this.actRoute.snapshot.paramMap.get('id');
    this.payStudentService.show(id).subscribe((data) => {
      this.paiements = data.data.payments
      this.students = data.data.students
      if (this.paiements && this.paiements.length > 0) { // Check if data exists
        setTimeout(() => {
          new DataTable('#datatables', {
            pagingType: 'full_numbers',
            pageLength: 15,
            processing: true,
            lengthMenu: [15, 30, 45],
            order: [[1, "desc"]]
          });
        }, 1)
      }
    });
  }

  validePaiement(id: any, i: any) {
    Swal.fire({
      title: 'Etes-vous sûr de vouloir Valider?',
      icon: 'error',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Oui',
      cancelButtonText: 'Non'
    }).then((result) => {
      if (result.isConfirmed) {
        this.payStudentService.valide(id).subscribe((data: any) => {
          console.log(data)
          if (data == 500) {
            this.configService.showErrorAlert('Erreur Les données ne sont pas validé');
          }
          if (data == 404) {
            this.configService.showErrorAlert('les données pas trouvé.');
          }
          if (data == 200) {
            this.ngOnInit(); // Call ngOnInit to reload the component
            this.configService.showSuccessAlert('La validation avec enregistrement effectuée.');
          }
        });
      }
    })
  }

  deleteDetailpayments(id: any, i: any) {
    Swal.fire({
      title: 'Etes-vous sûr de vouloir supprimer?',
      icon: 'error',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Oui',
      cancelButtonText: 'Non'
    }).then((result) => {
      if (result.isConfirmed) {
        this.payStudentService.delateDetailpayments(id).subscribe((data: any) => {
          if (data == 500) {
            this.configService.showErrorAlert('Erreur Les données ne sont pas supprimé');
          }
          if (data == 404) {
            this.configService.showErrorAlert('les données pas trouvé.');
          }
          if (data == 200) {
            // Remove the deleted row from the DataTable
            this.paiement_details.splice(i, 1);
            this.configService.showSuccessAlert('La suppression avec enregistrement effectuée.');
          }
        });
      }
    })
  }

  deleteDayments(id: any, i: any) {
    Swal.fire({
      title: 'Etes-vous sûr de vouloir supprimer?',
      icon: 'error',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Oui',
      cancelButtonText: 'Non'
    }).then((result) => {
      if (result.isConfirmed) {
        this.payStudentService.delete(id).subscribe((data: any) => {
          if (data == 500) {
            this.configService.showErrorAlert('Erreur Les données ne sont pas supprimé');
          }
          if (data == 404) {
            this.configService.showErrorAlert('les données pas trouvé.');
          }
          if (data == 200) {
            // Remove the deleted row from the DataTable
            this.paiements.splice(i, 1);
            this.configService.showSuccessAlert('La suppression avec enregistrement effectuée.');
          }
        });
      }
    })
  }

  activePayments(id: any, i: any) {
    Swal.fire({
      title: 'Etes-vous sûr de vouloir active?',
      icon: 'error',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Oui',
      cancelButtonText: 'Non'
    }).then((result) => {
      if (result.isConfirmed) {
        this.payStudentService.active(id).subscribe((data: any) => {
          if (data == 500) {
            this.configService.showErrorAlert('Erreur Les données ne sont pas supprimé');
          }
          if (data == 404) {
            this.configService.showErrorAlert('les données pas trouvé.');
          }
          if (data == 200) {
            // Remove the deleted row from the DataTable
            this.paiement_not_actives.splice(i, 1);
            this.configService.showSuccessAlert('L\'activation avec enregistrement effectuée.');
          }
        });
      }
    })
  }

  downloadRecu(id: any) {
    this.spinner.show();/** spinner starts on init */
    this.payStudentService.downloadReceiptpayments(id).subscribe({
      next: (data: Blob) => {
        const file = new Blob([data], { type: 'application/pdf' });
        const fileURL = URL.createObjectURL(file);
        window.open(fileURL);
        this.spinner.hide();/** spinner starts on init */
      },
      error: (error) => {
        this.spinner.hide();/** spinner starts on init */
        this.configService.showErrorAlert('Erreur lors du téléchargement du Réçu:');
        // Handle error here, such as displaying an error message to the user  
      }
    });
  }
}
