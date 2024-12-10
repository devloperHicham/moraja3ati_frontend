import { Component, OnInit } from '@angular/core';
import { SharedModule } from '../../share/shared.model';
import { ConfigService } from '../../services/config.service';
import { HomeService } from '../../services/home.service';
import { CanvasJSAngularChartsModule } from '@canvasjs/angular-charts';
import { Student } from '../../modules/students/models/student';
import { DashboardData } from '../../model/dashboard-data';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [SharedModule, CanvasJSAngularChartsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements OnInit {
  students: Student[] = [];
  dashboardData: DashboardData | null = null; // Typage strict
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  chartOptionStudents: any = [];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  chartOptionPaiements: any = [];

  constructor(
    private configService: ConfigService,
    private homeService: HomeService,
  ) {}

  ngOnInit(): void {
    this.getdateStudent();
    this.getGraphiqueStudent();
    this.getGraphiquePaiement();
  }
  getdateStudent(): void {
    this.homeService.getAll().subscribe({
      next: (data: DashboardData | null) => {
        this.dashboardData = data || null;
      },
      error: () => {
        this.configService.showErrorAlert(
          'Une erreur est survenue lors de la récupération des données.',
        );
      },
    });
  }

  getGraphiqueStudent() {
    this.homeService.getAll().subscribe({
      next: (data: DashboardData | null) => {
        const months = [
          { label: 'Janv.', y: 0 },
          { label: 'Févr.', y: 0 },
          { label: 'Mars', y: 0 },
          { label: 'Avr.', y: 0 },
          { label: 'Mai', y: 0 },
          { label: 'Juin', y: 0 },
          { label: 'Juil.', y: 0 },
          { label: 'Août', y: 0 },
          { label: 'Sept.', y: 0 },
          { label: 'Oct.', y: 0 },
          { label: 'Nov.', y: 0 },
          { label: 'Déc.', y: 0 },
        ];
        if (data && data.graph_students) {
          data.graph_students.forEach((val) => {
            if (val.month_id >= 1 && val.month_id <= 12) {
              months[val.month_id - 1].y = val.count;
            }
          });
        }
        this.chartOptionStudents = {
          animationEnabled: true,
          exportEnabled: true,
          /* title: {
          text: "Statistiques mensuelles  des inscriptions pour les étudiants"
        },*/
          data: [
            {
              type: 'pie',
              startAngle: 45,
              indexLabelPlacement: 'inside',
              dataPoints: months,
            },
          ],
        };
      },
      error: () => {
        this.configService.showErrorAlert(
          'Une erreur est survenue lors de la récupération des donnes.',
        );
      },
    });
  }

  getGraphiquePaiement() {
    this.homeService.getAll().subscribe({
      next: (data: DashboardData | null) => {
        const months = [
          { label: 'Janv.', y: 0 },
          { label: 'Févr.', y: 0 },
          { label: 'Mars', y: 0 },
          { label: 'Avr.', y: 0 },
          { label: 'Mai', y: 0 },
          { label: 'Juin', y: 0 },
          { label: 'Juil.', y: 0 },
          { label: 'Août', y: 0 },
          { label: 'Sept.', y: 0 },
          { label: 'Oct.', y: 0 },
          { label: 'Nov.', y: 0 },
          { label: 'Déc.', y: 0 },
        ];
        if (data && data.graph_paiements) {
          data.graph_paiements.forEach((val) => {
            if (val.month_id >= 1 && val.month_id <= 12) {
              months[val.month_id - 1].y = val.count;
            }
          });
        }

        this.chartOptionPaiements = {
          animationEnabled: true,
          exportEnabled: true,
          /* title: {
          text: "Statistiques Mensuelles des Paiements pour les étudiants"
        },*/
          axisY: {
            title: '',
          },
          data: [
            {
              type: 'column',
              dataPoints: months,
            },
          ],
        };
      },
      error: () => {
        this.configService.showErrorAlert(
          'Une erreur est survenue lors de la récupération des donnes.',
        );
      },
    });
  }
}
