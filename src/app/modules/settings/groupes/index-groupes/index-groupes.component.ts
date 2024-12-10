import { Component, OnInit, OnDestroy } from '@angular/core';
import Swal from 'sweetalert2';
import { SharedModule } from '../../../../share/shared.model';
import { GroupeService } from '../../services/groupe.service';
import { ConfigService } from '../../../../services/config.service';
import { Groupe } from '../../models/groupe';
import { Subject, takeUntil } from 'rxjs';
import { Config } from 'datatables.net';

@Component({
  selector: 'app-index-groupes',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './index-groupes.component.html',
  styleUrls: ['./index-groupes.component.css'],
})
export class IndexGroupesComponent implements OnInit, OnDestroy {
  groupes: Groupe[] = [];
  dtOptions: Config = {};
  loading = false;
  private destroy$ = new Subject<void>();

  constructor(
    private groupeService: GroupeService,
    private configService: ConfigService,
  ) {}

  ngOnInit(): void {
    this.initializeDataTableOptions();
    this.fetchGroupes();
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

  private fetchGroupes(): void {
    this.loading = true;
    this.groupeService
      .getAll()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (groupes: Groupe[]) => {
          this.groupes = groupes;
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
        this.groupeService
          .delete(id)
          .pipe(takeUntil(this.destroy$))
          .subscribe({
            next: () => {
              this.groupes.splice(index, 1);
              this.configService.showSuccessAlert('Action réussie.');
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
