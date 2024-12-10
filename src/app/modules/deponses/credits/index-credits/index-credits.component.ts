import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2';
import { SharedModule } from '../../../../share/shared.model';
import DataTable from 'datatables.net-dt';
import { ConfigService } from '../../../../services/config.service';
import { CreditService } from '../../services/credit.service';

@Component({
  selector: 'app-index-credits',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './index-credits.component.html',
  styleUrl: './index-credits.component.css'
})
export class IndexCreditsComponent implements OnInit {
  credits: any = [];
  dtOptions: any = {};

  constructor(private creditService: CreditService, private configService: ConfigService) { }

  ngOnInit(): void {
    this.getdata();
  }

  getdata() {
    this.creditService.getAll().subscribe((data: any) => {
      this.credits = data.data;
      if (this.credits && this.credits.length > 0) { // Check if data exists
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
  delete(id: any, i: any) {
    Swal.fire({
      title: 'Etes-vous sûr de vouloir supprimer?',
      icon: 'error',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Oui',
      cancelButtonText: 'Non'
    }).then((result) => {
      if (result.isConfirmed) {
        this.creditService.delete(id).subscribe((data: any) => {
          if (data == 500) {
            this.configService.showErrorAlert('Erreur Les données ne sont pas supprimé');
          }
          if (data == 600) {
            this.configService.showErrorAlert('Les données déjà liées avec d\'autres');
          }
          if (data == 404) {
            this.configService.showErrorAlert('les données pas trouvé.');
          }
          if (data == 200) {
            // Remove the deleted row from the DataTable
            this.credits.splice(i, 1);
            this.configService.showSuccessAlert('La suppression avec enregistrement effectuée.');
          }
        });
      }
    })
  }
}
