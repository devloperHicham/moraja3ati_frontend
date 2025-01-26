import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2';
import { CycleService } from '../../services/cycle.service';
import { SharedModule } from '../../../../share/shared.model';
import { ConfigService } from '../../../../services/config.service';
import { Cycle } from '../../models/cycle';

@Component({
  selector: 'app-index-cycles',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './index-cycles.component.html',
  styleUrls: ['./index-cycles.component.css'],
})
export class IndexCyclesComponent implements OnInit {
  cycles: Cycle[] = [];

  constructor(
    private cycleService: CycleService,
    private configService: ConfigService,
  ) {}

  ngOnInit(): void {
    this.fetchSchools();
  }

  private fetchSchools(): void {
    this.cycleService.getAll().subscribe({
      next: (data: Cycle[]) => {
        this.cycles = data;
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
        this.cycleService.delete(id).subscribe({
          next: (response) => {
            if (response.success) {
              this.cycles.splice(index, 1);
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
