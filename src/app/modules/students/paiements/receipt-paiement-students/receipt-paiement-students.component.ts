import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ConfigService } from '../../../../services/config.service';
import { PayStudentService } from '../../services/pay-student.service';
import { SharedModule } from '../../../../share/shared.model';
import { Student } from '../../models/student';
import { PayStudent } from '../../models/pay-student';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-receipt-paiement-students',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './receipt-paiement-students.component.html',
  styleUrl: './receipt-paiement-students.component.css',
})
export class ReceiptPaiementStudentsComponent implements OnInit {
  id = +this.actRoute.snapshot.paramMap.get('id')!; // Get id from route
  // Use signals for reactive state
  students = signal<Student | null>(null);
  paiements = signal<PayStudent[]>([]);

  constructor(
    private configService: ConfigService,
    private payStudentService: PayStudentService,
    private actRoute: ActivatedRoute,
    private spinner: NgxSpinnerService,
  ) {}

  ngOnInit(): void {
    this.fetchData();
  }

  fetchData() {
    const id = +this.actRoute.snapshot.paramMap.get('id')!; // Get id from route
    this.payStudentService.showRecuPaiement(id).subscribe({
      next: (data) => {
        if (data) {
          this.students.set(data.student);
          this.paiements.set(data.paiements);
        }
      },
      error: () => {
        this.configService.showErrorAlert(
          'Une erreur est survenue lors de la récupération des données.',
        );
      },
    });
  }

  downloadRecu(id: number): void {
    this.spinner.show(); // Démarrage du spinner
    this.payStudentService.downloadReceiptPayments(id).subscribe({
      next: (data: Blob | null) => {
        if (data) {
          const file = new Blob([data], { type: 'application/pdf' });
          const fileURL = URL.createObjectURL(file);
          window.open(fileURL);
        } else {
          this.configService.showErrorAlert(
            'Aucune donnée reçue pour le téléchargement du réçu.',
          );
        }
        this.spinner.hide(); // Arrêt du spinner
      },
      error: () => {
        this.spinner.hide(); // Arrêt du spinner en cas d'erreur
        this.configService.showErrorAlert(
          'Erreur lors du téléchargement du Réçu.',
        );
      },
    });
  }
}
