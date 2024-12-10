import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { SchoolService } from '../../services/school.service';
import { SharedModule } from '../../../../share/shared.model';
import { NgxSpinnerService } from 'ngx-spinner';
import { ConfigService } from '../../../../services/config.service';
import { ApiResponse } from '../../../../model/api-response';
import { School } from '../../models/school';

@Component({
  selector: 'app-edit-schools',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './edit-schools.component.html',
  styleUrl: './edit-schools.component.css',
})
export class EditSchoolsComponent implements OnInit {
  form!: FormGroup;
  submitted = false;

  constructor(
    private fb: FormBuilder,
    private configService: ConfigService,
    private schoolService: SchoolService,
    private actRoute: ActivatedRoute,
    private router: Router,
    private spinner: NgxSpinnerService,
  ) {}

  ngOnInit(): void {
    this.getData(); //this for display data
    this.form = this.fb.group({
      name: new FormControl('', [
        Validators.required,
        Validators.pattern('^([a-zA-ZêéèëàöÉÈÊÀÖËç0-9\\ ]{4,45})$'),
      ]),
      abr_name: new FormControl('', [
        Validators.required,
        Validators.pattern('^([a-zA-ZêéèëàöÉÈÊÀÖËç\\ ]{2,4})$'),
      ]),
      phone: new FormControl('', [
        Validators.required,
        Validators.pattern('^(0{1}[5678]{1}[0-9]{8})$'),
      ]),
      email: new FormControl('', [
        Validators.required,
        Validators.pattern(
          '^[a-zA-ZêéèëàöÉÈÊÀÖË0-9\\-_.]+@[a-zA-ZêéèëàöÉÈÊÀÖË0-9\\-_.]+\\.[a-z]{2,3}$',
        ),
      ]),
      address: new FormControl('', [
        Validators.required,
        Validators.pattern(
          '^([a-zA-ZêéèëàöÉÈÊÀÖËç0-9]{1}[a-zA-ZêéèëàöÉÈÊÀÖËç0-9\\- ]{4,255})$',
        ),
      ]),
      system: new FormControl('', [Validators.required]),
      website: new FormControl('', [
        Validators.pattern(
          '^[wW]+\\.[a-zA-ZêéèëàöÉÈÊÀÖË0-9\\-_]+\\.[a-zA-Z]{2,3}$',
        ),
      ]),
    });
  }
  //@return response()
  get f() {
    return this.form.controls;
  }
  getData() {
    const id = +this.actRoute.snapshot.paramMap.get('id')!;
    this.schoolService.show(id).subscribe({
      next: (data: School | null) => {
        if (!data) {
          this.router.navigateByUrl('schools');
          return;
        }
        this.form.patchValue({
          name: data.name,
          abr_name: data.abr_name,
          phone: data.phone,
          email: data.email,
          address: data.address,
          system: data.system,
          website: data.website,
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
    this.schoolService.update(id, this.form.value).subscribe({
      next: (res: ApiResponse<void>) => {
        this.spinner.hide();
        if (res.success) {
          this.configService.showSuccessAlert(res.message || 'Action réussie.');
          this.router.navigateByUrl('cycles');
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
    const target = val.target as HTMLInputElement;
    this.form.get('system')?.setValue(target.value);
  }
}
