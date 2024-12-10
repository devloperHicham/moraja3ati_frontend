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
import { LevelService } from '../../services/level.service';
import { CycleService } from '../../services/cycle.service';
import { ConfigService } from '../../../../services/config.service';
import { Cycle } from '../../models/cycle';
import { ApiResponse } from '../../../../model/api-response';

@Component({
  selector: 'app-add-levels',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './add-levels.component.html',
  styleUrl: './add-levels.component.css',
})
export class AddLevelsComponent implements OnInit {
  form!: FormGroup;
  submitted = false;
  cycles: Cycle[] = [];

  constructor(
    private fb: FormBuilder,
    private configService: ConfigService,
    private cycleService: CycleService,
    private levelService: LevelService,
    private actRoute: ActivatedRoute,
    private router: Router,
    private spinner: NgxSpinnerService,
  ) {}

  ngOnInit(): void {
    this.getCycle(); //this for display data
    this.form = this.fb.group({
      name: new FormControl('', [
        Validators.required,
        Validators.pattern('^([a-zA-ZêéèëàöÉÈÊÀÖËç0-9 ]{4,45})$'),
      ]),
      cycle_id: new FormControl('', [Validators.required]),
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
    this.levelService.create(this.form.value).subscribe({
      next: (res: ApiResponse<void>) => {
        this.spinner.hide();
        if (res.success) {
          this.configService.showSuccessAlert(res.message || 'Action réussie.');
          this.router.navigateByUrl('levels');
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

  getCycle(): void {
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
}
