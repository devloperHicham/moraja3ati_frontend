import { Component } from '@angular/core';
import { SharedModule } from '../../../../share/shared.model';
import { ConfigService } from '../../../../services/config.service';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { CaisseService } from '../../services/caisse.service';

@Component({
  selector: 'app-index-caisses',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './index-caisses.component.html',
  styleUrl: './index-caisses.component.css'
})
export class IndexCaissesComponent {
  sum_paiement !: number;
  sum_fraisInscription !: number;
  students: any = [];
  dtOptions: any = {};

  constructor(private actRoute: ActivatedRoute, private caisseService: CaisseService, private configService: ConfigService, private router: Router, private spinner: NgxSpinnerService) { }

  ngOnInit(): void {
    this.getData();
  }

  getData() {
    this.caisseService.getAll().subscribe((data: any) => {
      this.sum_paiement = data.data['sum_paiement'];
      this.sum_fraisInscription = data.data['sum_fraisInscription'];
    });
  }
}