import { Component, OnDestroy, OnInit } from '@angular/core';
import { SharedModule } from '../../../../share/shared.model';
import { ConfigService } from '../../../../services/config.service';
import { RappelService } from '../../services/rappel.service';
import { Rappel } from '../../models/rappel';
import Swal from 'sweetalert2';
import { Subject, takeUntil } from 'rxjs';
import { Config } from 'datatables.net';

@Component({
  selector: 'app-index-rappels',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './index-rappels.component.html',
  styleUrl: './index-rappels.component.css',
})
export class IndexRappelsComponent implements OnInit, OnDestroy {
  rappels: Rappel[] = [];
  dtOptions: Config = {};
  loading = false;
  private destroy$ = new Subject<void>();

  constructor(
    private rappelService: RappelService,
    private configService: ConfigService,
  ) {}

  ngOnInit(): void {
    this.initializeDataTableOptions();
    this.fetchRappels();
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

  private fetchRappels(): void {
    this.loading = true;
    this.rappelService
      .getAll()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: Rappel[]) => {
          this.rappels = data;
          this.loading = false;
        },
        error: () => {
          this.loading = false;
          this.configService.showErrorAlert(
            "Une erreur s'est produite lors du chargement des données.",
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
        this.rappelService
          .delete(id)
          .pipe(takeUntil(this.destroy$))
          .subscribe({
            next: (response) => {
              if (response.success) {
                this.rappels.splice(index, 1);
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

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
