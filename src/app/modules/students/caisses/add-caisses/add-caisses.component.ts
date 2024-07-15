import { Component } from '@angular/core';
import Swal from 'sweetalert2';
import { SharedModule } from '../../../../share/shared.model';
import DataTable from 'datatables.net-dt';
import { ConfigService } from '../../../../services/config.service';
import { CaisseService } from '../../services/caisse.service';

@Component({
  selector: 'app-add-caisses',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './add-caisses.component.html',
  styleUrl: './add-caisses.component.css'
})
export class AddCaissesComponent {
  paiements: any = [];
  dtOptions: any = {};

  constructor(private caisseService: CaisseService, private configService: ConfigService) { }

  ngOnInit(): void {
    this.getdata();
  }

  getdata() {
    this.caisseService.show().subscribe((data: any) => {
      this.paiements = data.data;
    });
  }
  downloadRapport() {
    this.caisseService.downloadRapport().subscribe({
      next: (data: Blob) => {
        const file = new Blob([data], { type: 'application/pdf' });
        const fileURL = URL.createObjectURL(file);
        window.open(fileURL);
      },
      error: (error) => {
        console.error('Error downloading receipt:', error);
        // Handle error here, such as displaying an error message to the user  
      }
    });
  }
}
