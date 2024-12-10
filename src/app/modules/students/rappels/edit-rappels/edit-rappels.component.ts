import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SharedModule } from '../../../../share/shared.model';
import { ConfigService } from '../../../../services/config.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { ActivatedRoute, Router } from '@angular/router';
import { RappelService } from '../../services/rappel.service';
import { LevelService } from '../../../settings/services/level.service';
import { Level } from '../../../settings/models/level';
import { ApiResponse } from '../../../../model/api-response';
import { Rappel } from '../../models/rappel';

@Component({
  selector: 'app-edit-rappels',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './edit-rappels.component.html',
  styleUrl: './edit-rappels.component.css',
})
export class EditRappelsComponent implements OnInit {
  // Properties
  form!: FormGroup;
  submitted = false;
  levels: Level[] = [];

  // Constructor with dependency injection
  constructor(
    private fb: FormBuilder,
    private configService: ConfigService,
    private rappelService: RappelService,
    private levelService: LevelService,
    private router: Router,
    private spinner: NgxSpinnerService,
    private actRoute: ActivatedRoute,
  ) {}

  // Lifecycle hook: ngOnInit
  ngOnInit(): void {
    this.buildForm();
    this.getLevels();
    this.getData();
  }

  // Method to build the form
  buildForm(): void {
    // Initializing the form group
    this.form = this.fb.group({
      full_name: [
        '',
        [
          Validators.required,
          Validators.pattern('^([a-zA-ZêéèëàöÉÈÊÀÖËç\\ ]{8,45})$'),
        ],
      ],
      phone: [
        '',
        [Validators.required, Validators.pattern('^(0{1}[5678]{1}[0-9]{8})$')],
      ],
      obs: [
        '',
        [
          Validators.required,
          Validators.pattern(
            '^([a-zA-ZêéèëàöÉÈÊÀÖËç0-9]{1}[a-zA-ZêéèëàöÉÈÊÀÖËç0-9 ]{4,255})$',
          ),
        ],
      ],
      level_id: ['', [Validators.required]],
    });
  }

  // Getter for accessing form controls
  get f() {
    return this.form.controls;
  }
  getData() {
    const id = +this.actRoute.snapshot.paramMap.get('id')!;
    this.rappelService.show(id).subscribe({
      next: (data: Rappel | null) => {
        if (!data) {
          this.router.navigateByUrl('levels');
          return;
        }
        this.form.setValue({
          full_name: data.full_name,
          phone: data.phone,
          obs: data.obs,
          level_id: data.level_id,
        });
      },
      error: () => {
        this.configService.showErrorAlert(
          'Une erreur est survenue lors de la récupération des donnes.',
        );
      },
    });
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
      return;
    }
    this.spinner.show();
    const id = +this.actRoute.snapshot.paramMap.get('id')!;
    this.rappelService.update(id, this.form.value).subscribe({
      next: (res: ApiResponse<void>) => {
        this.spinner.hide();
        if (res.success) {
          this.configService.showSuccessAlert(res.message || 'Action réussie.');
          this.router.navigateByUrl('rappels');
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
  system(val: Event): void {
    const target = val.target as HTMLSelectElement;
    this.form.get('cycle_id')?.setValue(target.value);
  }

  getLevels(): void {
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
}
