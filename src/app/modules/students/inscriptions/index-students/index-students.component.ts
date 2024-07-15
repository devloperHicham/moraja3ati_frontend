import { Component } from '@angular/core';
import Swal from 'sweetalert2';
import { SharedModule } from '../../../../share/shared.model';
import DataTable from 'datatables.net-dt';
import { ConfigService } from '../../../../services/config.service';
import { StudentService } from '../../services/student.service';
import { ClasseService } from '../../services/classe.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-index-students',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './index-students.component.html',
  styleUrl: './index-students.component.css'
})
export class IndexStudentsComponent {
  students: any = [];
  matiers: any[] = [];
  dtOptions: any = {};

  constructor(private studentService: StudentService, private configService: ConfigService, private actRoute: ActivatedRoute, private classeService: ClasseService) { }

  ngOnInit(): void {
    this.getdata();
  }

  getdata() {
    this.studentService.getAll().subscribe((data: any) => {
      this.students = data.data; // Sort data by ID in descending order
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

  // Récupérer les matiers complet de student
  showMatiers(id: any) {
    this.classeService.show(id).subscribe((data: any) => {
      this.matiers = data.data;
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
        this.studentService.delete(id).subscribe((data: any) => {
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
