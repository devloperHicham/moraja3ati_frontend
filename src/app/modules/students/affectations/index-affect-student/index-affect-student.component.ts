import { Component, OnInit } from '@angular/core';
import { SharedModule } from '../../../../share/shared.model';
import { ConfigService } from '../../../../services/config.service';
import DataTable from 'datatables.net-dt';
import { GroupeService } from '../../../settings/services/groupe.service';
import { Groupe } from '../../../settings/models/groupe';

@Component({
  selector: 'app-index-affect-student',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './index-affect-student.component.html',
  styleUrl: './index-affect-student.component.css'
})
export class IndexAffectStudentComponent implements OnInit {
  groupes: Groupe[] = [];

  constructor(
    private groupeService: GroupeService,
    private configService: ConfigService,
  ) {}

  ngOnInit(): void {
    this.fetchData();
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

  private fetchData(): void {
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
}