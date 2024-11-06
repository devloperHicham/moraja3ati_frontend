import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import DataTable from 'datatables.net-dt';
import { ConfigService } from '../../../../services/config.service';
import { PayStudentService } from '../../services/pay-student.service';
import { SharedModule } from '../../../../share/shared.model';
import { ClasseService } from '../../services/classe.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import Swal from 'sweetalert2';
import { data } from 'jquery';

@Component({
  selector: 'app-receipt-paiement-students',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './receipt-paiement-students.component.html',
  styleUrl: './receipt-paiement-students.component.css'
})
export class ReceiptPaiementStudentsComponent {

  id: string | null = null;
  dtOptions: any = {};
  paiements: any[] = [];
  students: any | null = null;

  constructor(private modalService: NgbModal, private classeService: ClasseService, private configService: ConfigService, private payStudentService: PayStudentService, private actRoute: ActivatedRoute, private router: Router, private spinner: NgxSpinnerService) { }

  ngOnInit(): void {
    this.getData(); //this for display data
  }

  getData() {
    let student_id = this.actRoute.snapshot.paramMap.get('id');
    this.payStudentService.showRecuPaiement(student_id).subscribe((data: any) => {
      this.paiements = data.data.payments;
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
