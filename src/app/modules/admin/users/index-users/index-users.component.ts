import { Component, OnInit, OnDestroy } from '@angular/core';
import Swal from 'sweetalert2';
import { SharedModule } from '../../../../share/shared.model';
import { UserService } from '../../services/user.service';
import { ConfigService } from '../../../../services/config.service';
import { Subject, takeUntil } from 'rxjs';
import { Config } from 'datatables.net';
import { User } from '../../model/user';

@Component({
  selector: 'app-index-users',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './index-users.component.html',
  styleUrls: ['./index-users.component.css'],
})
export class IndexUsersComponent implements OnInit, OnDestroy {
  users: User[] = [];
  dtOptions: Config = {};
  loading = false;
  private destroy$ = new Subject<void>();

  constructor(
    private userService: UserService,
    private configService: ConfigService,
  ) {}

  ngOnInit(): void {
    this.initializeDataTableOptions();
    this.fetchUsers();
  }

  /**
   * Initializes the DataTable options.
   */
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

  /**
   * Fetches the list of users.
   */
  private fetchUsers(): void {
    this.loading = true;
    this.userService
      .getAll()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (users: User[]) => {
          this.users = users;
          this.loading = false;
        },
        error: () => {
          this.loading = false;
          this.configService.showErrorAlert(
            "Une erreur s'est produite lors du chargement des utilisateurs.",
          );
        },
      });
  }

  /**
   * Deletes a user account after confirmation.
   * @param id - The user ID to be deleted.
   * @param index - The index of the user in the list to be removed.
   */
  delete(id: number, index: number): void {
    Swal.fire({
      title: 'Etes-vous sûr de vouloir désactiver ce compte ?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Oui, désactiver',
      cancelButtonText: 'Annuler',
    }).then((result) => {
      if (result.isConfirmed) {
        this.userService
          .delete(id)
          .pipe(takeUntil(this.destroy$))
          .subscribe({
            next: (response) => {
              if (response.success) {
                this.users.splice(index, 1);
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
    // Clean up the observable subscriptions when the component is destroyed
    this.destroy$.next();
    this.destroy$.complete();
  }
}
