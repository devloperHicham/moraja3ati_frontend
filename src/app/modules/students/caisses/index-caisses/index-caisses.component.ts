import { Component, OnInit } from '@angular/core';
import { SharedModule } from '../../../../share/shared.model';
import { ConfigService } from '../../../../services/config.service';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { CaisseService } from '../../services/caisse.service';
import { Config } from 'datatables.net';
import { Caisse } from '../../models/caisse';

@Component({
  selector: 'app-index-caisses',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './index-caisses.component.html',
  styleUrl: './index-caisses.component.css',
})
export class IndexCaissesComponent implements OnInit {
  sumPaiement = 0;
  sumFraisInscription = 0;
  dtOptions: Config = {};

  constructor(
    private actRoute: ActivatedRoute,
    private caisseService: CaisseService,
    private configService: ConfigService,
    private router: Router,
    private spinner: NgxSpinnerService,
  ) {}

  ngOnInit(): void {
    this.getData();
  }
  private getData(): void {
    this.caisseService
      .getAll()
      .subscribe({
        next: (data: Caisse | null) => {
          if (data) {
            this.sumPaiement = data.sum_paiement;
            this.sumFraisInscription = data.sum_fraisInscription;
          } else {
            this.sumPaiement = 0;
            this.sumFraisInscription = 0;
          }
        },
        error: () => {
          this.configService.showErrorAlert(
            "Une erreur s'est produite lors du chargement des données."
          );
        },
      });
  }

}
