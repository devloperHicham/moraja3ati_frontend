import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2';
import { SchoolService } from '../../services/school.service';
import { SharedModule } from '../../../../share/shared.model';
import { ConfigService } from '../../../../services/config.service';
import { School } from '../../models/school';

@Component({
  selector: 'app-index-schools',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './index-schools.component.html',
  styleUrls: ['./index-schools.component.css'],
})
export class IndexSchoolsComponent implements OnInit {
  schools: School[] = [];

  constructor(
    private schoolService: SchoolService,
    private configService: ConfigService,
  ) {}

  ngOnInit(): void {
    this.fetchSchools();
  }

  private fetchSchools(): void {
    this.schoolService.getAll().subscribe({
      next: (data: School[]) => {
        this.schools = data;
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
        this.schoolService.delete(id).subscribe({
          next: (response) => {
            if (response.success) {
              this.schools.splice(index, 1);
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
