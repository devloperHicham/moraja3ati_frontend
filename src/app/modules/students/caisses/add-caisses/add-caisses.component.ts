import { Component, OnInit } from '@angular/core';
import { SharedModule } from '../../../../share/shared.model';
import { ConfigService } from '../../../../services/config.service';
import { CaisseService } from '../../services/caisse.service';
import { PayDetailStudent } from '../../models/pay-detail-student';

@Component({
  selector: 'app-add-caisses',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './add-caisses.component.html',
  styleUrl: './add-caisses.component.css',
})
export class AddCaissesComponent implements OnInit {
  payDetailStudent: PayDetailStudent[] = [];

  constructor(
    private caisseService: CaisseService,
    private configService: ConfigService,
  ) {}

  ngOnInit(): void {
    this.fetchdata();
  }

  private fetchdata(): void {
    this.caisseService.show().subscribe({
      next: (data: PayDetailStudent[] | null) => {
        this.payDetailStudent = data || [];
      },
      error: () => {
        this.configService.showErrorAlert(
          'Une erreur est survenue lors de la récupération des donnes.',
        );
      },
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
      },
    });
  }
}
