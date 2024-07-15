import { Component } from '@angular/core';
import { SharedModule } from '../../../../share/shared.model';
import DataTable from 'datatables.net-dt';
import { ConfigService } from '../../../../services/config.service';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { AbsStudentService } from '../../services/abs-student.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-add-abs-student',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './add-abs-student.component.html',
  styleUrl: './add-abs-student.component.css'
})
export class AddAbsStudentComponent {
  students: any = [];
  dtOptions: any = {};

  constructor(private absStudentService:AbsStudentService, private actRoute: ActivatedRoute, private configService: ConfigService, private router: Router, private spinner: NgxSpinnerService) { }

  ngOnInit(): void {
    this.getdata();
  }

  getdata() {
    this.absStudentService.getAll().subscribe((data: any) => {
      this.students = data.data;
      if (this.students && this.students.length > 0) { // Check if data exists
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
  delete(id: any, i: any) {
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
        this.absStudentService.delete(id).subscribe((data: any) => {
          if (data == 500) {
            this.configService.showErrorAlert('Erreur Les données ne sont pas supprimé');
          }
          if (data == 600) {
            this.configService.showErrorAlert('Les données déjà liées avec d\'autres');
          }
          if (data == 404) {
            this.configService.showErrorAlert('les données pas trouvé.');
          }
          if (data == 200) {
            // Remove the deleted row from the DataTable
            this.students.splice(i, 1);
            this.configService.showSuccessAlert('La suppression avec enregistrement effectuée.');
          }
        });
      }
    })
  }
}
