import { Component, OnInit, signal } from '@angular/core';
import { SharedModule } from '../../../share/shared.model';
import { ConfigService } from '../../../services/config.service';
import { AlertService } from '../../../services/alert.service';
import { PayStudent } from '../../../modules/students/models/pay-student';
import DataTable from 'datatables.net-dt';

@Component({
  selector: 'app-incomplet-paiement',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './incomplet-paiement.component.html',
  styleUrl: './incomplet-paiement.component.css',
})
export class IncompletPaiementComponent implements OnInit {
  paiement = signal<PayStudent[]>([]);

  constructor(
    private alertService: AlertService,
    private configService: ConfigService,
  ) {}

  ngOnInit(): void {
    this.fetchDatas();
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

  private fetchDatas(): void {
    this.alertService.getIncompletPaiement().subscribe({
      next: (data: PayStudent[]) => {
        if (data.length > 0) {
          this.initializeDataTableOptions();
          this.paiement.set(data);
        }
      },
      error: () => {
        this.configService.showErrorAlert(
          "Une erreur s'est produite lors du chargement des données.",
        );
      },
    });
  }
}
