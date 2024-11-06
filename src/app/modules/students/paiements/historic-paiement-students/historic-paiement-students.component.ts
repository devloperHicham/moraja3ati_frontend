import { Component, ElementRef, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import DataTable from 'datatables.net-dt';
import { ConfigService } from '../../../../services/config.service';
import { PayStudentService } from '../../services/pay-student.service';
import { SharedModule } from '../../../../share/shared.model';
import { ClasseService } from '../../services/classe.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-historic-paiement-students',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './historic-paiement-students.component.html',
  styleUrl: './historic-paiement-students.component.css'
})
export class HistoricPaiementStudentsComponent {

  id: string | null = null;
  dtOptions: any = {};
  paiements: any[] = [];
  students: any | null = null;

  constructor(private modalService: NgbModal, private classeService: ClasseService, private configService: ConfigService, private payStudentService: PayStudentService, private actRoute: ActivatedRoute, private router: Router, private spinner: NgxSpinnerService) { }

  ngOnInit(): void {
    this.id = this.actRoute.snapshot.paramMap.get('id');  //get id from route
    this.getData(); //this for display data
  }

  getData() {
    let id = this.actRoute.snapshot.paramMap.get('id');
    this.payStudentService.showNotActivePaiement(id).subscribe((data) => {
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
            this.paiements.splice(i, 1);
            this.configService.showSuccessAlert('L\'activation avec enregistrement effectuée.');
          }
        });
      }
    })
  }
}
