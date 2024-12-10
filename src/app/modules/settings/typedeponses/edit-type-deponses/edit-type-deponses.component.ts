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
import { ConfigService } from '../../../../services/config.service';
import { TypeDeponseService } from '../../services/type-deponse.service';
import { ApiResponse } from '../../../../model/api-response';
import { TypeDeponse } from '../../models/type-deponse';

@Component({
  selector: 'app-edit-type-deponses',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './edit-type-deponses.component.html',
  styleUrl: './edit-type-deponses.component.css',
})
export class EditTypeDeponsesComponent implements OnInit {
  form!: FormGroup;
  submitted = false;

  constructor(
    private fb: FormBuilder,
    private configService: ConfigService,
    private typeDeponseService: TypeDeponseService,
    private actRoute: ActivatedRoute,
    private router: Router,
    private spinner: NgxSpinnerService,
  ) {}

  ngOnInit(): void {
    this.getData(); //this for display data
    this.form = this.fb.group({
      name: new FormControl('', [
        Validators.required,
        Validators.pattern('^([a-zA-ZêéèëàöÉÈÊÀÖËç0-9\\ ]{3,45})$'),
      ]),
    });
  }
  //@return response()
  get f() {
    return this.form.controls;
  }
  getData() {
    const id = +this.actRoute.snapshot.paramMap.get('id')!;
    this.typeDeponseService.show(id).subscribe({
      next: (data: TypeDeponse | null) => {
        if (!data) {
          this.router.navigateByUrl('deponses');
          return;
        }
        this.form.patchValue({
          benefit: data.name,
        });
      },
      error: () => {
        this.configService.showErrorAlert(
          'Une erreur est survenue lors de la récupération des donnes.',
        );
      },
    });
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
    this.typeDeponseService.update(id, this.form.value).subscribe({
      next: (res: ApiResponse<void>) => {
        this.spinner.hide();
        if (res.success) {
          this.configService.showSuccessAlert(res.message || 'Action réussie.');
          this.router.navigateByUrl('type-deponses');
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
