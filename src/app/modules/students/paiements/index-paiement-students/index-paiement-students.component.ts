import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ConfigService } from '../../../../services/config.service';
import { PayStudentService } from '../../services/pay-student.service';
import { SharedModule } from '../../../../share/shared.model';
import Swal from 'sweetalert2';
import { Student } from '../../models/student';
import { PayStudent } from '../../models/pay-student';

@Component({
  selector: 'app-index-paiement-students',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './index-paiement-students.component.html',
  styleUrl: './index-paiement-students.component.css',
})
export class IndexPaiementStudentsComponent implements OnInit {
  id = +this.actRoute.snapshot.paramMap.get('id')!; // Get id from route
  // Use signals for reactive state
  students = signal<Student | null>(null);
  paiements = signal<PayStudent[]>([]);

  constructor(
    private configService: ConfigService,
    private payStudentService: PayStudentService,
    private actRoute: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.fetchData();
  }

  fetchData() {
    const id = +this.actRoute.snapshot.paramMap.get('id')!; // Get id from route
    this.payStudentService.getAll(id).subscribe({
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
        this.payStudentService.delete(id).subscribe({
          next: (response) => {
            if (response.success) {
              const updatedpaiements = [...this.paiements()];
              updatedpaiements.splice(index, 1);
              this.paiements.set(updatedpaiements);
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

  valide(id: number): void {
    Swal.fire({
      title: 'Etes-vous sûr de vouloir Valider?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Oui, valider',
      cancelButtonText: 'Annuler',
    }).then((result) => {
      if (result.isConfirmed) {
        this.payStudentService.valide(id).subscribe({
          next: (response) => {
            if (response.success) {
              this.fetchData();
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
