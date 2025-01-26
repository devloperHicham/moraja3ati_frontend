import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2';
import { SharedModule } from '../../../../share/shared.model';
import { LevelService } from '../../services/level.service';
import { ConfigService } from '../../../../services/config.service';
import { Level } from '../../models/level';

@Component({
  selector: 'app-index-levels',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './index-levels.component.html',
  styleUrls: ['./index-levels.component.css'],
})
export class IndexLevelsComponent implements OnInit {
  levels: Level[] = [];

  constructor(
    private levelService: LevelService,
    private configService: ConfigService,
  ) {}

  ngOnInit(): void {
    this.fetchSchools();
  }

  private fetchSchools(): void {
    this.levelService.getAll().subscribe({
      next: (data: Level[]) => {
        this.levels = data;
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
        this.levelService.delete(id).subscribe({
          next: (response) => {
            if (response.success) {
              this.levels.splice(index, 1);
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
