import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Config } from 'datatables.net';
import { ConfigService } from '../../../../services/config.service';
import { PayStudentService } from '../../services/pay-student.service';
import { SharedModule } from '../../../../share/shared.model';
import { Subject, takeUntil } from 'rxjs';
import { Student } from '../../models/student';
import { PayStudent } from '../../models/pay-student';
import { StudentService } from '../../services/student.service';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-receipt-paiement-students',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './receipt-paiement-students.component.html',
  styleUrl: './receipt-paiement-students.component.css',
})
export class ReceiptPaiementStudentsComponent implements OnInit, OnDestroy {
  students: Student | null = null;
  paiements: PayStudent[] = [];
  dtOptions: Config = {};
  loading = false;
  private destroy$ = new Subject<void>();

  constructor(
    private configService: ConfigService,
    private payStudentService: PayStudentService,
    private studentService: StudentService,
    private actRoute: ActivatedRoute,
    private spinner: NgxSpinnerService,
  ) {}

  ngOnInit(): void {
    this.initializeDataTableOptions();
    this.fetchData();
    this.fetchStudent();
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

  private fetchData(): void {
    this.loading = true;
    const id = +this.actRoute.snapshot.paramMap.get('id')!;
    this.payStudentService
      .showRecuPaiement(id)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: PayStudent[]) => {
          this.paiements = data || [];
          this.loading = false;
        },
        error: () => {
          this.loading = false;
          this.configService.showErrorAlert(
            "Une erreur s'est produite lors du chargement des données.",
          );
        },
      });
  }
  private fetchStudent(): void {
    const id = +this.actRoute.snapshot.paramMap.get('id')!;
    this.studentService.show(id).subscribe({
      next: (data: Student | null) => {
        this.students = data || null;
      },
      error: () => {
        this.configService.showErrorAlert(
          "Une erreur s'est produite lors du chargement des données.",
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

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
