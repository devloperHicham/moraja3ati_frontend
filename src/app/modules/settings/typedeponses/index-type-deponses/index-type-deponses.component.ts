import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2';
import { SharedModule } from '../../../../share/shared.model';
import { ConfigService } from '../../../../services/config.service';
import { TypeDeponseService } from '../../services/type-deponse.service';
import { TypeDeponse } from '../../models/type-deponse'; // Assuming a model for TypeDeponse

@Component({
  selector: 'app-index-type-deponses',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './index-type-deponses.component.html',
  styleUrls: ['./index-type-deponses.component.css'],
})
export class IndexTypeDeponsesComponent implements OnInit {
  typeDeponses: TypeDeponse[] = [];

  constructor(
    private typeDeponseService: TypeDeponseService,
    private configService: ConfigService,
  ) {}

  ngOnInit(): void {
    this.fetchSchools();
  }

  private fetchSchools(): void {
    this.typeDeponseService.getAll().subscribe({
      next: (data: TypeDeponse[]) => {
        this.typeDeponses = data;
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
        this.typeDeponseService.delete(id).subscribe({
          next: (response) => {
            if (response.success) {
              this.typeDeponses.splice(index, 1);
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
