import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2';
import { SharedModule } from '../../../../share/shared.model';
import { MatiereService } from '../../services/matiere.service';
import { ConfigService } from '../../../../services/config.service';
import { Matiere } from '../../models/matiere'; // Assuming you have a Matiere model

@Component({
  selector: 'app-index-matiers',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './index-matiers.component.html',
  styleUrls: ['./index-matiers.component.css'],
})
export class IndexMatiersComponent implements OnInit {
  matieres: Matiere[] = [];

  constructor(
    private matiereService: MatiereService,
    private configService: ConfigService,
  ) {}

  ngOnInit(): void {
    this.fetchSchools();
  }

  private fetchSchools(): void {
    this.matiereService.getAll().subscribe({
      next: (data: Matiere[]) => {
        this.matieres = data;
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
        this.matiereService.delete(id).subscribe({
          next: (response) => {
            if (response.success) {
              this.matieres.splice(index, 1);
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
