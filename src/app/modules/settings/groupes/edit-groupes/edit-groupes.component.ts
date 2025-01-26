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
import { Cycle } from '../../models/cycle';
import { Matiere } from '../../models/matiere';
import { Level } from '../../models/level';
import { Teacher } from '../../../teachers/models/teacher';
import { Groupe } from '../../models/groupe';
import { ApiResponse } from '../../../../model/api-response';
import { AffectTeacher } from '../../../teachers/models/affect-teacher';

@Component({
  selector: 'app-edit-groupes',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './edit-groupes.component.html',
  styleUrl: './edit-groupes.component.css',
})
export class EditGroupesComponent implements OnInit {
  form!: FormGroup;
  submitted = false;
  cycles: Cycle[] = [];
  matiers: Matiere[] = [];
  levels: Level[] = [];
  teachers: Teacher[] = [];
  affectTeacher: AffectTeacher[] = [];

  constructor(
    private fb: FormBuilder,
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
    this.getData(); //this for display data
    this.form = this.fb.group({
      name: new FormControl('', [
        Validators.required,
        Validators.pattern('^([a-zA-ZêéèëàöÉÈÊÀÖËç0-9 ]{4,45})$'),
      ]),
      price: [
        '',
        [Validators.required, Validators.pattern('^[0-9]+(.[0-9]{1,2})?$')],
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

  getData() {
    const id = +this.actRoute.snapshot.paramMap.get('id')!;
    this.groupeService.show(id).subscribe({
      next: (data: Groupe | null) => {
        if (!data) {
          this.router.navigateByUrl('groupes');
          return;
        }
        this.form.patchValue({
          name: data.name,
          price: data.price,
          nbr_seance: data.nbr_seance,
          cycle_id: data.cycle_id,
          level_id: data.level_id,
          matiere_id: data.matiere_id,
          teacher_id: data.teacher_id,
          paiement_type: data.paiement_type,
        });
        this.fetchTeachers(data.matiere_id);
        this.fetchLevels(data.cycle_id);
      },
      error: () => {
        this.configService.showErrorAlert(
          'Erreur lors de la récupération des données.',
        );
      },
    });
  }

  private fetchLevels(cycleId: number): void {
    this.groupeService.level(cycleId).subscribe({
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

  private fetchTeachers(matiereId: number): void {
    this.groupeService.teacher(matiereId).subscribe({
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

  // Set data to insert in database
  submit(): void {
    this.submitted = true;
    if (this.form.invalid) {
      this.configService.showErrorAlert(
        'Veuillez corriger les erreurs dans le formulaire.',
      );
      return;
    }

    this.spinner.show(); // Spinner starts on submit
    const id = +this.actRoute.snapshot.paramMap.get('id')!;
    this.groupeService.update(id, this.form.value).subscribe({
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
        this.configService.showErrorAlert("Erreur lors de l'enregistrement.");
      },
    });
  }

  // Update paiement type value in form
  systemPaiementType(event: Event): void {
    const target = event.target as HTMLSelectElement;
    this.form.get('paiement_type')?.setValue(target.value);
  }

  // Update level_id value in form
  systemLevel(event: Event): void {
    const target = event.target as HTMLSelectElement;
    this.form.get('level_id')?.setValue(target.value);
  }

  // Update teacher_id value in form
  systemTeacher(event: Event): void {
    const target = event.target as HTMLSelectElement;
    this.form.get('teacher_id')?.setValue(target.value);
  }
  getDatatypePaiement(event: Event): void {
    const target = event.target as HTMLSelectElement;
    this.form.get('paiement_type')?.setValue(target.value);
  }
  getDataLevels(event: Event): void {
    const target = event.target as HTMLSelectElement;
    this.form.get('level_id')?.setValue(target.value);
  }
  getDataTeachers(event: Event): void {
    const target = event.target as HTMLSelectElement;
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
