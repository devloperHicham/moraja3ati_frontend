import { Component, OnDestroy, OnInit } from '@angular/core';
import { SharedModule } from '../../../../share/shared.model';
import { Config } from 'datatables.net';
import { ConfigService } from '../../../../services/config.service';
import Swal from 'sweetalert2';
import { AbsTeacherService } from '../../services/abs-teacher.service';
import { Subject, takeUntil } from 'rxjs';
import { AbsTeacher } from '../../models/abs-teacher';

@Component({
  selector: 'app-add-abs-teachers',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './add-abs-teachers.component.html',
  styleUrl: './add-abs-teachers.component.css',
})
export class AddAbsTeachersComponent implements OnInit, OnDestroy {
  absTeacher: AbsTeacher[] = [];
  dtOptions: Config = {};
  loading = false;
  private destroy$ = new Subject<void>();

  constructor(
    private absTeacherService: AbsTeacherService,
    private configService: ConfigService,
  ) {}

  ngOnInit(): void {
    this.initializeDataTableOptions();
    this.fetchData();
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
    this.absTeacherService
      .show(0)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: AbsTeacher[]) => {
          this.absTeacher = data || [];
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
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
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
        this.absTeacherService
          .delete(id)
          .pipe(takeUntil(this.destroy$))
          .subscribe({
            next: (response) => {
              if (response.success) {
                this.absTeacher.splice(index, 1);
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
