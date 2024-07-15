import { Component, OnInit } from '@angular/core';
import { TeacherService } from '../../services/teacher.service';
import { ConfigService } from '../../../../services/config.service';
import { SharedModule } from '../../../../share/shared.model';
import DataTable from 'datatables.net-dt';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-index-teachers',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './index-teachers.component.html',
  styleUrls: ['./index-teachers.component.css']
})
export class IndexTeachersComponent implements OnInit {
  teachers: any[] = [];
  dtOptions: any = {};

  constructor(private teacherService: TeacherService, private configService: ConfigService) { }

  ngOnInit(): void {
    this.getData();
  }

  getData() {
    this.teacherService.getAll().subscribe((data: any) => {
      this.teachers = data.data;
      if (this.teachers && this.teachers.length > 0) {
        setTimeout(() => {
          new DataTable('#datatables', {
            pagingType: 'full_numbers',
            pageLength: 15,
            processing: true,
            lengthMenu: [15, 30, 45],
            order: [[1, "desc"]]
          });
        }, 1);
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
        this.teacherService.delete(id).subscribe((data: any) => {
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
            this.teachers.splice(i, 1);
            this.configService.showSuccessAlert('La suppression avec enregistrement effectuée.');
            // Reinitialize DataTable after deletion
            setTimeout(() => {
              new DataTable('#datatables', {
                pagingType: 'full_numbers',
                pageLength: 15,
                processing: true,
                lengthMenu: [15, 30, 45],
                order: [[1, "desc"]]
              });
            }, 1);
          }
        });
      }
    })
  }
}
