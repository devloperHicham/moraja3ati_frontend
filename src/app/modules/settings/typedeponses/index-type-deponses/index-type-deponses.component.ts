import { Component, OnInit, OnDestroy } from '@angular/core';
import Swal from 'sweetalert2';
import { Subject, takeUntil } from 'rxjs';
import { SharedModule } from '../../../../share/shared.model';
import { ConfigService } from '../../../../services/config.service';
import { TypeDeponseService } from '../../services/type-deponse.service';
import { TypeDeponse } from '../../models/type-deponse'; // Assuming a model for TypeDeponse
import { Config } from 'datatables.net';

@Component({
  selector: 'app-index-type-deponses',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './index-type-deponses.component.html',
  styleUrls: ['./index-type-deponses.component.css'],
})
export class IndexTypeDeponsesComponent implements OnInit, OnDestroy {
  typeDeponses: TypeDeponse[] = [];
  dtOptions: Config = {};
  loading = false;
  private destroy$ = new Subject<void>();

  constructor(
    private typeDeponseService: TypeDeponseService,
    private configService: ConfigService,
  ) {}

  ngOnInit(): void {
    this.initializeDataTableOptions();
    this.fetchTypeDeponses();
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

  private fetchTypeDeponses(): void {
    this.loading = true;
    this.typeDeponseService
      .getAll()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (typeDeponses: TypeDeponse[]) => {
          this.typeDeponses = typeDeponses;
          this.loading = false;
        },
        error: () => {
          this.loading = false;
          this.configService.showErrorAlert(
            "Une erreur s'est produite lors du chargement des types de dépenses."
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
        this.typeDeponseService
          .delete(id)
          .pipe(takeUntil(this.destroy$))
          .subscribe({
            next: (response) => {
              if (response.success) {
                this.typeDeponses.splice(index, 1);
                this.configService.showSuccessAlert(response.message || 'Suppression réussie.');
              } else {
                this.configService.showErrorAlert(response.message || 'Une erreur s’est produite.');
              }
            },
            error: () => {
              this.configService.showErrorAlert(
                'Une erreur est survenue lors de la suppression.'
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
