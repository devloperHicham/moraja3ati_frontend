import { Component, OnInit, signal } from '@angular/core';
import Swal from 'sweetalert2';
import { SharedModule } from '../../../../share/shared.model';
import { ConfigService } from '../../../../services/config.service';
import { StudentService } from '../../services/student.service';
import { Student } from '../../models/student';
import { Classe } from '../../models/classe';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { BadgeModule } from 'primeng/badge';
import DataTable from 'datatables.net-dt';

@Component({
  selector: 'app-index-students',
  standalone: true,
  imports: [SharedModule, TableModule, ButtonModule, DialogModule, BadgeModule],
  templateUrl: './index-students.component.html',
  styleUrl: './index-students.component.css',
})
export class IndexStudentsComponent implements OnInit {
  students = signal<Student[]>([]);
  classes = signal<Classe[]>([]);

  constructor(
    private studentService: StudentService,
    private configService: ConfigService,
  ) {}

  ngOnInit(): void {
    this.fetchStudents();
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

  private fetchStudents(): void {
    this.studentService.getAll().subscribe({
      next: (data: Student[]) => {
        if (data.length > 0) {
          this.initializeDataTableOptions();
          this.students.set(data);
        }
      },
      error: () => {
        this.configService.showErrorAlert(
          "Une erreur s'est produite lors du chargement des données.",
        );
      },
    });
  }

  // Récupérer les matiers complet de student
  showMatiers(id: number): void {
    this.studentService.classe(id).subscribe({
      next: (data: Classe[]) => {
        this.classes.set(data);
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
        this.studentService.delete(id).subscribe({
          next: (response) => {
            if (response.success) {
              const updatedStudents = [...this.students()];
              updatedStudents.splice(index, 1); // Removes the student at index 1
              this.students.set(updatedStudents);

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
