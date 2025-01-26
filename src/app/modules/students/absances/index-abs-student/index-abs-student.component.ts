import { Component, OnInit } from '@angular/core';
import { SharedModule } from '../../../../share/shared.model';
import { ConfigService } from '../../../../services/config.service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { GroupeService } from '../../../settings/services/groupe.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { DataService } from '../../../../services/data.service';
import { AbsStudentService } from '../../services/abs-student.service';
import { Groupe } from '../../../settings/models/groupe';

@Component({
  selector: 'app-index-abs-student',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './index-abs-student.component.html',
  styleUrl: './index-abs-student.component.css',
})
export class IndexAbsStudentComponent implements OnInit {
  submitted = false;
  form!: FormGroup;
  groupes: Groupe[] = [];

  constructor(
    private absStudentService: AbsStudentService,
    private fb: FormBuilder,
    private dataService: DataService,
    private groupeService: GroupeService,
    private actRoute: ActivatedRoute,
    private configService: ConfigService,
    private router: Router,
    private spinner: NgxSpinnerService,
  ) {}

  ngOnInit(): void {
    this.getGroupes();
    this.form = this.fb.group({
      groupe_id: ['', [Validators.required]],
      date: ['', [Validators.required]],
    });
  }

  //@return response()
  get f() {
    return this.form.controls;
  }

  // Method to get today's date
  getTodayDate(): string {
    return this.configService.getTodayDate();
  }

  //set data to insert in database
  submit(): void {
    this.submitted = true;
    if (this.form.invalid) {
      this.configService.showErrorAlert(
        'Veuillez corriger les erreurs dans le formulaire.',
      );
      this.router.navigateByUrl('/abs-students');
    }
    const id = this.form.value['groupe_id'];
    // Set the values in the service
    this.dataService.setGroupeId(this.form.value['groupe_id']);
    this.dataService.setDate(this.form.value['date']);
    this.router.navigateByUrl('/edit-abs-students/' + id);
  }

  // Method to get all groupes
  getGroupes(): void {
    this.groupeService.getActiveGrp().subscribe({
      next: (data: Groupe[]) => {
        this.groupes = data;
      },
      error: () => {
        this.configService.showErrorAlert(
          'Une erreur est survenue lors de la récupération des donnes.',
        );
      },
    });
  }

  downloadExcel() {
    const groupeId = this.form.value.groupe_id;
    const date = this.form.value.date;

    if (groupeId && date) {
      this.absStudentService.downloadExcel(groupeId, date).subscribe(
        (data: Blob) => {
          const blob = new Blob([data], {
            type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
          });
          const downloadURL = window.URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = downloadURL;
          link.download = 'absent_students.xlsx';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          window.URL.revokeObjectURL(downloadURL);
        },
        () => {
          this.configService.showErrorAlert(
            'Erreur lors du téléchargement du fichier Excel.',
          );
        },
      );
    } else {
      this.configService.showErrorAlert(
        'Veuillez remplir les champs Groupe et Date.',
      );
    }
  }
}
