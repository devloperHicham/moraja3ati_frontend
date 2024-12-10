import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2';
import { SharedModule } from '../../../share/shared.model';
import DataTable from 'datatables.net-dt';
import { ConfigService } from '../../../services/config.service';
import { AlertService } from '../../../services/alert.service';

@Component({
  selector: 'app-incomplet-paiement',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './incomplet-paiement.component.html',
  styleUrl: './incomplet-paiement.component.css'
})
export class IncompletPaiementComponent implements OnInit {
  paiement: any = [];
  dtOptions: any = {};

  constructor(private alertService: AlertService, private configService: ConfigService) { }

  ngOnInit(): void {
    this.getdata();
  }

  getdata() {
    this.alertService.getIncompletPaiement().subscribe((data: any) => {
      this.paiement = data.data;
      if (this.paiement && this.paiement.length > 0) { // Check if data exists
        setTimeout(() => {
          new DataTable('#datatables', {
            pagingType: 'full_numbers',
            pageLength: 15,
            processing: true,
            lengthMenu: [15, 30, 45],
            order: [[1, "desc"]]
          });
        }, 1)
      }
    });
  }
}
