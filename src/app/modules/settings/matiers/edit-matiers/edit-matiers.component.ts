import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatiereService } from '../../services/matiere.service';
import { SharedModule } from '../../../../share/shared.model';
import { NgxSpinnerService } from 'ngx-spinner';
import { ConfigService } from '../../../../services/config.service';
import { ApiResponse } from '../../../../model/api-response';
import { Matiere } from '../../models/matiere';

@Component({
  selector: 'app-edit-matiers',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './edit-matiers.component.html',
  styleUrl: './edit-matiers.component.css',
})
export class EditMatiersComponent implements OnInit {
  form!: FormGroup;
  submitted = false;

  constructor(
    private fb: FormBuilder,
    private configService: ConfigService,
    private matiereService: MatiereService,
    private router: Router,
    private spinner: NgxSpinnerService,
    private actRoute: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this. getData();
    this.form = this.fb.group({
      name: new FormControl('', [
        Validators.required,
        Validators.pattern('^([a-zA-ZêéèëàöÉÈÊÀÖËç ]{4,45})$'),
      ]),
      abr_name: new FormControl('', [
        Validators.required,
        Validators.pattern('^([a-zA-ZêéèëàöÉÈÊÀÖËç ]{2,4})$'),
      ]),
    });
  }

  getData() {
    const id = +this.actRoute.snapshot.paramMap.get('id')!;
    this.matiereService.show(id).subscribe({
      next: (data: Matiere | null) => {
        if (!data) {
          this.router.navigateByUrl('matiers');
          return;
        }
        this.form.patchValue({
          name: data.name,
          abr_name: data.abr_name,
        });
      },
      error: () => {
        this.configService.showErrorAlert(
          'Une erreur est survenue lors de la récupération des donnes.',
        );
      },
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
    const id = +this.actRoute.snapshot.paramMap.get('id')!;
    this.spinner.show();
    this.matiereService.update(id, this.form.value).subscribe({
      next: (res: ApiResponse<void>) => {
        this.spinner.hide();
        if (res.success) {
          this.configService.showSuccessAlert(res.message || 'Action réussie.');
          this.router.navigateByUrl('matiers');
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
}
