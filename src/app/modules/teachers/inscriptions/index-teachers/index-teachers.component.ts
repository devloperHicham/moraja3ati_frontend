import { Component, OnDestroy, OnInit } from '@angular/core';
import { TeacherService } from '../../services/teacher.service';
import { ConfigService } from '../../../../services/config.service';
import { SharedModule } from '../../../../share/shared.model';
import { Config } from 'datatables.net';
import Swal from 'sweetalert2';
import { Teacher } from '../../models/teacher';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-index-teachers',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './index-teachers.component.html',
  styleUrls: ['./index-teachers.component.css'],
})
export class IndexTeachersComponent implements OnInit, OnDestroy {
  teachers: Teacher[] = [];
  dtOptions: Config = {};
  loading = false;
  private destroy$ = new Subject<void>();

  constructor(
    private teacherService: TeacherService,
    private configService: ConfigService,
  ) {}

  ngOnInit(): void {
    this.initializeDataTableOptions();
    this.fetchTeachers();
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

  private fetchTeachers(): void {
    this.loading = true;
    this.teacherService
      .getAll()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: Teacher[]) => {
          this.teachers = data;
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
        this.teacherService
          .delete(id)
          .pipe(takeUntil(this.destroy$))
          .subscribe({
            next: (response) => {
              if (response.success) {
                this.teachers.splice(index, 1);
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
