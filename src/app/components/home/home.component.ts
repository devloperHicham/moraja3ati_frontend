import { Component, OnInit, inject, signal } from '@angular/core';
import { SharedModule } from '../../share/shared.model';
import { ConfigService } from '../../services/config.service';
import { HomeService } from '../../services/home.service';
import { CanvasJSAngularChartsModule } from '@canvasjs/angular-charts';
import { DashboardData } from '../../model/dashboard-data';

interface ChartPoint {
  label: string;
  y: number;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [SharedModule, CanvasJSAngularChartsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements OnInit {
  dashboardData = signal<DashboardData | null>(null);
  chartOptionStudents: any = [];
  chartOptionPaiements: any = [];
  private configService = inject(ConfigService);
  private homeService = inject(HomeService);
  loading = signal(false);

  ngOnInit(): void {
    this.fetchData();
  }

  fetchData() {
    this.loading.set(true);
    this.homeService.getAll().subscribe({
      next: (data) => {
        if (data) {
          this.dashboardData.set(data);
          this.setChartStudents(data.graph_students);
          this.setChartPaiements(data.graph_paiements);
        }
        this.loading.set(false);
      },
      error: (error) => {
        this.loading.set(false);
        console.error(error);
        this.configService.showErrorAlert(
          'Une erreur est survenue lors de la récupération des données.',
        );
      },
    });
  }

  setChartStudents(data: any) {
    const months: ChartPoint[] = [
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
   
    if (data) {
      data.forEach((val: any) => {
        if (val.month_id >= 1 && val.month_id <= 12) {
          months[val.month_id - 1].y = val.count;
        }
      });
    }

    this.chartOptionStudents = {
      animationEnabled: true,
      exportEnabled: true,
      data: [
        {
          type: 'pie',
          startAngle: 45,
          indexLabelPlacement: 'inside',
          dataPoints: months,
        },
      ],
    };
  }

  setChartPaiements(data: any) {
    const months: ChartPoint[] = [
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

    if (data) {
      data.forEach((val: any) => {
        if (val.month_id >= 1 && val.month_id <= 12) {
          months[val.month_id - 1].y = val.count;
        }
      });
    }
    
    this.chartOptionPaiements = {
      animationEnabled: true,
      exportEnabled: true,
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
  }
}
