import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute} from '@angular/router';
import { Config } from 'datatables.net-dt';
import { ConfigService } from '../../../../services/config.service';
import { PayStudentService } from '../../services/pay-student.service';
import { SharedModule } from '../../../../share/shared.model';
import Swal from 'sweetalert2';
import { Student } from '../../models/student';
import { PayStudent } from '../../models/pay-student';
import { Subject, takeUntil } from 'rxjs';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-index-paiement-students',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './index-paiement-students.component.html',
  styleUrl: './index-paiement-students.component.css',
})
export class IndexPaiementStudentsComponent implements OnInit, OnDestroy  {
  
  id = +this.actRoute.snapshot.paramMap.get('id')!; //get id from route
  students: Student| null = null;
  paiements: PayStudent[] = [];
  dtOptions: Config = {};
  loading = false;
  private destroy$ = new Subject<void>();

  constructor(
    private configService: ConfigService,
    private payStudentService: PayStudentService,
    private actRoute: ActivatedRoute,
    private studentService: StudentService,
  ) {}

  ngOnInit(): void {
    this.initializeDataTableOptions();
    this.fetchStudents();
    this.showStudent();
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

  private fetchStudents(): void {
    const id = +this.actRoute.snapshot.paramMap.get('id')!; //get id from route
    this.loading = true;
    this.payStudentService
      .getAll(id)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: PayStudent[]) => {
          this.paiements = data;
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

    // Récupérer les matiers complet de student
    showStudent(): void {
      const id = +this.actRoute.snapshot.paramMap.get('id')!; //get id from route
      this.studentService.show(id).subscribe({
        next: (data: Student | null) => {
          this.students = data;
        },
        error: () => {
          this.configService.showErrorAlert(
            'Une erreur est survenue lors de la récupération des donnes.',
          );
        },
      });
    }

  delete(id: number, index: number): void {
    Swal.fire({
      title: 'Etes-vous sûr de vouloir supprimer?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Oui, supprimer',
      cancelButtonText: 'Annuler',
    }).then((result) => {
      if (result.isConfirmed) {
        this.payStudentService
          .delete(id)
          .pipe(takeUntil(this.destroy$))
          .subscribe({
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

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  valide(id: number, index: number): void {
    Swal.fire({
      title: 'Etes-vous sûr de vouloir Valider?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Oui, supprimer',
      cancelButtonText: 'Annuler',
    }).then((result) => {
      if (result.isConfirmed) {
        this.payStudentService.valide(id).subscribe({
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
