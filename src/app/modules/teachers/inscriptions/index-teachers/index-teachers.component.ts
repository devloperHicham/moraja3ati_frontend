import { Component, OnInit } from '@angular/core';
import { TeacherService } from '../../services/teacher.service';
import { ConfigService } from '../../../../services/config.service';
import { SharedModule } from '../../../../share/shared.model';
import Swal from 'sweetalert2';
import { Teacher } from '../../models/teacher';
import DataTable from 'datatables.net-dt';

@Component({
  selector: 'app-index-teachers',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './index-teachers.component.html',
  styleUrls: ['./index-teachers.component.css'],
})
export class IndexTeachersComponent implements OnInit {
  teachers: Teacher[] = [];

  constructor(
    private teacherService: TeacherService,
    private configService: ConfigService,
  ) {}

  ngOnInit(): void {
    this.fetchSchools();
  }

  private initializeDataTableOptions(): void {
    setTimeout(() => {
      new DataTable('#datatables', {
        pagingType: 'full_numbers',
        pageLength: 15,
        processing: true,
        lengthMenu: [15, 30, 45],
        order: [[1, 'desc']],
        language: {
          search: 'Rechercher:',
          lengthMenu: 'Afficher _MENU_ entrées',
          info: 'Affichage de _START_ à _END_ sur _TOTAL_ entrées',
          paginate: {
            first: 'Premier',
            last: 'Dernier',
            next: 'Suivant',
            previous: 'Précédent',
          },
        },
      });
    }, 1);
  }

  private fetchSchools(): void {
    this.teacherService.getAll().subscribe({
      next: (data: Teacher[]) => {
        this.initializeDataTableOptions();
        this.teachers = data;
      },
      error: () => {
        this.configService.showErrorAlert(
          'Une erreur est survenue lors de la récupération des donnes.',
        );
      },
    });
  }

  delete(id: number, index: number): void {
    Swal.fire({
      title: 'Etes-vous sûr de vouloir supprimer?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Oui, supprimer',
      cancelButtonText: 'Annuler',
    }).then((result) => {
      if (result.isConfirmed) {
        this.teacherService.delete(id).subscribe({
          next: (response) => {
            if (response.success) {
              this.teachers.splice(index, 1);
              this.configService.showSuccessAlert(
                response.message || 'Action réussie.',
              );
            } else {
              this.configService.showErrorAlert(
                response.message || 'Une erreur s’est produite.',
              );
            }
          },
          error: () => {
            this.configService.showErrorAlert(
              'Une erreur est survenue lors de la suppression.',
            );
          },
        });
      }
    });
  }
}
