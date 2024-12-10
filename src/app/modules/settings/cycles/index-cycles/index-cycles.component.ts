import { Component, OnInit, OnDestroy } from '@angular/core';
import Swal from 'sweetalert2';
import { Subject, takeUntil } from 'rxjs';
import { CycleService } from '../../services/cycle.service';
import { SharedModule } from '../../../../share/shared.model';
import { ConfigService } from '../../../../services/config.service';
import { Cycle } from '../../models/cycle';
import { Config } from 'datatables.net';

@Component({
  selector: 'app-index-cycles',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './index-cycles.component.html',
  styleUrls: ['./index-cycles.component.css'],
})
export class IndexCyclesComponent implements OnInit, OnDestroy {
  cycles: Cycle[] = [];
  dtOptions: Config = {};
  loading = false;
  private destroy$ = new Subject<void>();

  constructor(
    private cycleService: CycleService,
    private configService: ConfigService,
  ) {}

  ngOnInit(): void {
    this.initializeDataTableOptions();
    this.fetchCycles();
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

  private fetchCycles(): void {
    this.loading = true;
    this.cycleService
      .getAll()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (cycles: Cycle[]) => {
          this.cycles = cycles;
          this.loading = false;
        },
        error: () => {
          this.loading = false;
          this.configService.showErrorAlert(
            "Une erreur s'est produite lors du chargement des cycles.",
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
        this.cycleService
          .delete(id)
          .pipe(takeUntil(this.destroy$))
          .subscribe({
            next: (response) => {
              if (response.success) {
                this.cycles.splice(index, 1);
                this.configService.showSuccessAlert(response.message || 'Action réussie.');
              } else {
                this.configService.showErrorAlert(response.message || 'Une erreur s’est produite.');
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
