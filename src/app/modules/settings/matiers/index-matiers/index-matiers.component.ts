import { Component, OnInit, OnDestroy } from '@angular/core';
import Swal from 'sweetalert2';
import { SharedModule } from '../../../../share/shared.model';
import { MatiereService } from '../../services/matiere.service';
import { ConfigService } from '../../../../services/config.service';
import { Matiere } from '../../models/matiere'; // Assuming you have a Matiere model
import { Subject, takeUntil } from 'rxjs';
import { Config } from 'datatables.net';

@Component({
  selector: 'app-index-matiers',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './index-matiers.component.html',
  styleUrls: ['./index-matiers.component.css'],
})
export class IndexMatiersComponent implements OnInit, OnDestroy {
  matieres: Matiere[] = [];
  dtOptions: Config = {};
  loading = false;
  private destroy$ = new Subject<void>();

  constructor(
    private matiereService: MatiereService,
    private configService: ConfigService
  ) {}

  ngOnInit(): void {
    this.initializeDataTableOptions();
    this.fetchMatieres();
  }

  private initializeDataTableOptions(): void {
    this.dtOptions = {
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
    };
  }

  private fetchMatieres(): void {
    this.loading = true;
    this.matiereService
      .getAll()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (matieres: Matiere[]) => {
          this.matieres = matieres;
          this.loading = false;
        },
        error: () => {
          this.loading = false;
          this.configService.showErrorAlert(
            "Une erreur s'est produite lors du chargement des données."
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
        this.matiereService
          .delete(id)
          .pipe(takeUntil(this.destroy$))
          .subscribe({
            next: (response) => {
              if (response.success) {
                this.matieres.splice(index, 1);
                this.configService.showSuccessAlert(response.message || 'Action réussie.');
              } else {
                this.configService.showErrorAlert(response.message || 'Une erreur s’est produite.');
              }
            },
            error: () => {
              this.configService.showErrorAlert(
                "Une erreur est survenue lors de la suppression."
              );
            },
          });
      }
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
