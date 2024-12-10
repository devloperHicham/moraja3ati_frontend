import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Config } from 'datatables.net';
import { ConfigService } from '../../../../services/config.service';
import { PayStudentService } from '../../services/pay-student.service';
import { SharedModule } from '../../../../share/shared.model';
import Swal from 'sweetalert2';
import { Subject, takeUntil } from 'rxjs';
import { PayStudent } from '../../models/pay-student';
import { Student } from '../../models/student';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-historic-paiement-students',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './historic-paiement-students.component.html',
  styleUrl: './historic-paiement-students.component.css',
})
export class HistoricPaiementStudentsComponent implements OnInit, OnDestroy {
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
      .showNotActivePaiement(id)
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

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
  active(id: number, index: number): void {
    Swal.fire({
      title: 'Etes-vous sûr de vouloir active?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Oui, active',
      cancelButtonText: 'Annuler',
    }).then((result) => {
      if (result.isConfirmed) {
        this.payStudentService.active(id).subscribe({
          next: (response) => {
            if (response.success) {
              this.paiements.splice(index, 1);
              this.configService.showSuccessAlert(
                response.message || 'Action réussie.',
              );
            } else {
              this.configService.showErrorAlert(
                response.message || 'Une erreur s’est produite.',
              );
            }
          },
          error: () => {
            this.configService.showErrorAlert(
              'Une erreur est survenue lors de la suppression.',
            );
          },
        });
      }
    });
  }
}
