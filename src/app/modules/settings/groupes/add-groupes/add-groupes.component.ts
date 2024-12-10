import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { SharedModule } from '../../../../share/shared.model';
import { NgxSpinnerService } from 'ngx-spinner';
import { CycleService } from '../../services/cycle.service';
import { ConfigService } from '../../../../services/config.service';
import { MatiereService } from '../../services/matiere.service';
import { GroupeService } from '../../services/groupe.service';
import { TeacherService } from '../../../teachers/services/teacher.service';
import { LevelService } from '../../services/level.service';
import { Cycle } from '../../models/cycle';
import { Matiere } from '../../models/matiere';
import { Level } from '../../models/level';
import { Teacher } from '../../../teachers/models/teacher';
import { ApiResponse } from '../../../../model/api-response';
import { AffectTeacher } from '../../../teachers/models/affect-teacher';

@Component({
  selector: 'app-add-groupes',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './add-groupes.component.html',
  styleUrl: './add-groupes.component.css',
})
export class AddGroupesComponent implements OnInit {
  form!: FormGroup;
  submitted = false;
  cycles: Cycle[] = [];
  matiers: Matiere[] = [];
  levels: Level[] = [];
  teachers: Teacher[] = [];
  affectTeacher: AffectTeacher[] = [];

  constructor(
    private fb: FormBuilder,
    private teacherService: TeacherService,
    private levelSevice: LevelService,
    private configService: ConfigService,
    private matiereService: MatiereService,
    private cycleService: CycleService,
    private groupeService: GroupeService,
    private actRoute: ActivatedRoute,
    private router: Router,
    private spinner: NgxSpinnerService,
  ) {}

  ngOnInit(): void {
    this.getCycles(); //this for display data
    this.getMatiers(); //this for display data
    this.form = this.fb.group({
      name: new FormControl('', [
        Validators.required,
        Validators.pattern('^([a-zA-ZêéèëàöÉÈÊÀÖËç0-9 ]{4,45})$'),
      ]),
      price: [
        '',
        [Validators.required, Validators.pattern('^([1-9]{1}[0-9]{1,3})$')],
      ],
      nbr_seance: [
        '',
        [Validators.required, Validators.pattern('^([1-9]{1}[0-9]{0,1})$')],
      ],
      cycle_id: ['', [Validators.required]],
      level_id: ['', [Validators.required]],
      matiere_id: ['', [Validators.required]],
      teacher_id: ['', [Validators.required]],
      paiement_type: [1, [Validators.required]],
    });
  }
  //@return response()
  get f() {
    return this.form.controls;
  }
  //set data to insert in database
  submit(): void {
    this.submitted = true;
    if (this.form.invalid) {
      this.configService.showErrorAlert(
        'Veuillez corriger les erreurs dans le formulaire.',
      );
      return;
    }
    this.spinner.show();
    this.groupeService.create(this.form.value).subscribe({
      next: (res: ApiResponse<void>) => {
        this.spinner.hide();
        if (res.success) {
          this.configService.showSuccessAlert(res.message || 'Action réussie.');
          this.router.navigateByUrl('groupes');
        } else {
          this.configService.showErrorAlert(
            res.message || 'Une erreur s’est produite.',
          );
        }
      },
      error: () => {
        this.spinner.hide();
        this.configService.showErrorAlert(
          "Une erreur est survenue lors de l'enregistrement.",
        );
      },
    });
  }
  getDatatypePaiement(val: Event): void {
    const target = val.target as HTMLInputElement; // or HTMLSelectElement if it's a select dropdown
    this.form.get('paiement_type')?.setValue(target.value);
  }
  getDataLevels(val: Event): void {
    const target = val.target as HTMLInputElement; // or HTMLSelectElement if it's a select dropdown
    this.form.get('level_id')?.setValue(target.value);
  }

  getDataTeachers(val: Event): void {
    const target = val.target as HTMLInputElement; // or HTMLSelectElement if it's a select dropdown
    this.form.get('teacher_id')?.setValue(target.value);
  }
  getDataCycles(val: Event): void {
    const target = val.target as HTMLInputElement; // or HTMLSelectElement if it's a select dropdown
    const id = parseInt(target.value);
    this.groupeService.level(id).subscribe({
      next: (data: Level[] | null) => {
        this.levels = data || [];
      },
      error: () => {
        this.configService.showErrorAlert(
          'Une erreur est survenue lors de la récupération des cycles.',
        );
      },
    });
  }

  getDataMatiers(val: Event): void {
    const target = val.target as HTMLInputElement; // or HTMLSelectElement if it's a select dropdown
    const id = parseInt(target.value);
    this.groupeService.teacher(id).subscribe({
      next: (data: AffectTeacher[] | null) => {
        this.affectTeacher = data || [];
      },
      error: () => {
        this.configService.showErrorAlert(
          'Une erreur est survenue lors de la récupération des matières.',
        );
      },
    });
  }
  // Fetch all matiers
  getMatiers(): void {
    this.matiereService.getAll().subscribe({
      next: (data: Matiere[]) => {
        this.matiers = data;
      },
      error: () => {
        this.configService.showErrorAlert(
          'Une erreur est survenue lors de la récupération des matières.',
        );
      },
    });
  }

  // Fetch all cycles
  getCycles(): void {
    this.cycleService.getAll().subscribe({
      next: (data: Cycle[]) => {
        this.cycles = data;
      },
      error: () => {
        this.configService.showErrorAlert(
          'Une erreur est survenue lors de la récupération des cycles.',
        );
      },
    });
  }
}
