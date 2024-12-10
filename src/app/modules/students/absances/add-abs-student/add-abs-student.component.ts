import { Component, OnDestroy, OnInit } from '@angular/core';
import { SharedModule } from '../../../../share/shared.model';
import { Config } from 'datatables.net';
import { ConfigService } from '../../../../services/config.service';
import { AbsStudentService } from '../../services/abs-student.service';
import Swal from 'sweetalert2';
import { Subject, takeUntil } from 'rxjs';
import { AbsStudent } from '../../models/abs-student';

@Component({
  selector: 'app-add-abs-student',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './add-abs-student.component.html',
  styleUrl: './add-abs-student.component.css',
})
export class AddAbsStudentComponent implements OnInit, OnDestroy {
  absStudent: AbsStudent[] = [];
  dtOptions: Config = {};
  loading = false;
  private destroy$ = new Subject<void>();
  
  constructor(
    private absStudentService: AbsStudentService,
    private configService: ConfigService,
  ) {}

  ngOnInit(): void {
    this.initializeDataTableOptions();
    this.fetchdata();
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

  private fetchdata(): void {
    this.loading = true;
    this.absStudentService
      .getAll()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: AbsStudent[]) => {
          this.absStudent = data;
          this.loading = false;
        },
        error: () => {
          this.loading = false;
          this.configService.showErrorAlert(
            "Une erreur s'est produite lors du chargement des data.",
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
        this.absStudentService
          .delete(id)
          .pipe(takeUntil(this.destroy$))
          .subscribe({
            next: (response) => {
              if (response.success) {
                this.absStudent.splice(index, 1);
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
}
