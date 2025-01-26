import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2';
import { SharedModule } from '../../../../share/shared.model';
import { GroupeService } from '../../services/groupe.service';
import { ConfigService } from '../../../../services/config.service';
import { Groupe } from '../../models/groupe';
import DataTable from 'datatables.net-dt';

@Component({
  selector: 'app-index-groupes',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './index-groupes.component.html',
  styleUrls: ['./index-groupes.component.css'],
})
export class IndexGroupesComponent implements OnInit {
  groupes: Groupe[] = [];

  constructor(
    private groupeService: GroupeService,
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
    this.groupeService.getAll().subscribe({
      next: (data: Groupe[]) => {
        this.initializeDataTableOptions();
        this.groupes = data;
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
        this.groupeService.delete(id).subscribe({
          next: (response) => {
            if (response.success) {
              this.groupes.splice(index, 1);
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
