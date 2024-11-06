import { Component } from '@angular/core';
import { SharedModule } from '../../share/shared.model';
import { ConfigService } from '../../services/config.service';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { HomeService } from '../../services/home.service';
import { CanvasJS, CanvasJSAngularChartsModule } from '@canvasjs/angular-charts';


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [SharedModule, CanvasJSAngularChartsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  students: any = [];
  cycleActives: any[] = [];
  cycleInactives: any[] = [];
  totalStudents!: number;
  activeStudents!: number;
  inactiveStudents!: number;
  activePercentage!: number;
  inactivePercentage!: number;
  caisse!: number;
  deponse!: number;
  caissePercentage!: number;
  deponsePercentage!: number;
  totalInactiveStudentsPerCycle: any[] = [];
  totalActiveStudentsPerCycle: { [key: number]: number } = {};
  chartOptionStudents: any = [];
  chartOptionPaiements: any = [];

  constructor(private configService: ConfigService, private homeService: HomeService, private router: Router, private spinner: NgxSpinnerService) { }

  ngOnInit(): void {
    this.getdateStudent();
    this.getGraphiqueStudent();
    this.getGraphiquePaiement();
  }

  getdateStudent() {
    this.homeService.getAll().subscribe((data) => {
      this.activeStudents = data.data.active,
        this.inactiveStudents = data.data.inactive,
        this.caisse = data.data.caisse,
        this.deponse = data.data.deponse,
        this.activePercentage = data.data.percentageActive,
        this.inactivePercentage = data.data.percentageInactive,
        this.caissePercentage = data.data.percentageCaisse,
        this.deponsePercentage = data.data.percentageDeponse,
        this.cycleActives = data.data.cycleActives,
        this.cycleInactives = data.data.cycleInactives,
        this.totalActiveStudentsPerCycle = data.data.totalActiveStudentsPerCycle;
      this.totalInactiveStudentsPerCycle = data.data.totalInactiveStudentsPerCycle;
    });
  }

  getGraphiqueStudent() {
    this.homeService.getAll().subscribe((data) => {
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
        { label: 'Déc.', y: 0 }
      ];

      data.data.graph_students.forEach((val: any) => {
        if (val.month_id >= 1 && val.month_id <= 12) {
          months[val.month_id - 1].y = val.count;
        }
      });

      this.chartOptionStudents = {
        animationEnabled: true,
        exportEnabled: true,
       /* title: {
          text: "Statistiques mensuelles  des inscriptions pour les étudiants"
        },*/
        data: [{
          type: "pie",
          startAngle: 45,
          indexLabelPlacement: "inside",
          dataPoints: months
        }
        ]
      };
    });
  }

  getGraphiquePaiement() {
    this.homeService.getAll().subscribe((data) => {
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
        { label: 'Déc.', y: 0 }
      ];

      data.data.graph_paiements.forEach((val: any) => {
        if (val.month_id >= 1 && val.month_id <= 12) {
          months[val.month_id - 1].y = val.count;
        }
      });

      this.chartOptionPaiements = {
        animationEnabled: true,
        exportEnabled: true,
       /* title: {
          text: "Statistiques Mensuelles des Paiements pour les étudiants"
        },*/
        axisY: {
          title: ""
        },
        data: [
          {
            type: "column",
            dataPoints: months
          }
        ]
      };
    });
  }

}
