import { Component, OnDestroy, OnInit } from '@angular/core';
import { SharedModule } from '../../../../share/shared.model';
import { Config } from 'datatables.net';
import { ConfigService } from '../../../../services/config.service';
import { Groupe } from '../../../settings/models/groupe';
import { Subject, takeUntil } from 'rxjs';
import { GroupeService } from '../../../settings/services/groupe.service';

@Component({
  selector: 'app-index-affect-student',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './index-affect-student.component.html',
  styleUrl: './index-affect-student.component.css'
})
export class IndexAffectStudentComponent implements OnInit, OnDestroy{
  groupes: Groupe[] = [];
  dtOptions: Config = {};
  loading = false;
  private destroy$ = new Subject<void>();

  constructor(
    private groupeService: GroupeService,
    private configService: ConfigService
  ) {}

  ngOnInit(): void {
    this.initializeDataTableOptions();
    this.fetchLevels();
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

  private fetchLevels(): void {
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
            "Une erreur s'est produite lors du chargement des données."
          );
        },
      });
  }
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}