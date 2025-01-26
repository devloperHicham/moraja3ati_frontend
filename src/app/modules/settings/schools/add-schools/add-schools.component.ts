import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { SchoolService } from '../../services/school.service';
import { SharedModule } from '../../../../share/shared.model';
import { NgxSpinnerService } from 'ngx-spinner';
import { ConfigService } from '../../../../services/config.service';
import { ApiResponse } from '../../../../model/api-response';

@Component({
  selector: 'app-add-schools',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './add-schools.component.html',
  styleUrl: './add-schools.component.css',
})
export class AddSchoolsComponent implements OnInit {
  form!: FormGroup;
  submitted = false;

  constructor(
    private fb: FormBuilder,
    private configService: ConfigService,
    private schoolService: SchoolService,
    private router: Router,
    private spinner: NgxSpinnerService,
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      name: [
        '',
        [
          Validators.required,
          Validators.pattern('^[a-zA-ZéèêëàöÉÈÊÀÖËç0-9 ]{4,45}$'), // Adjusted regex for name
        ],
      ],
      abr_name: [
        '',
        [
          Validators.required,
          Validators.pattern('^[a-zA-ZéèêëàöÉÈÊÀÖËç]{2,4}$'), // Adjusted regex for abbreviation
        ],
      ],
      phone: [
        '',
        [
          Validators.required,
          Validators.pattern('^(0[5678][0-9]{8})$'), // Adjusted regex for phone numbers
        ],
      ],
      email: [
        '',
        [
          Validators.required,
          Validators.pattern(
            '^[a-zA-ZéèêëàöÉÈÊÀÖË0-9._%+-]+@[a-zA-ZéèêëàöÉÈÊÀÖË0-9.-]+.[a-zA-Z]{2,3}$',
          ), // More robust email regex
        ],
      ],
      address: [
        '',
        [
          Validators.required,
          Validators.pattern(
            '^([a-zA-ZéèêëàöÉÈÊÀÖËç0-9][a-zA-ZéèêëàöÉÈÊÀÖËç0-9-.,;:()_ ]{4,255})$', // Improved regex for address
          ),
        ],
      ],
      system: ['', [Validators.required]],
      website: [
        '',
        [
          Validators.pattern(
            '^(https?://)?(www\\.)?[a-zA-Z0-9-]+\\.[a-zA-Z]{2,3}(/.*)?$',
          ), // Adjusted regex for URL
        ],
      ],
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
    this.schoolService.create(this.form.value).subscribe({
      next: (res: ApiResponse<void>) => {
        this.spinner.hide();
        if (res.success) {
          this.configService.showSuccessAlert(res.message || 'Action réussie.');
          this.router.navigateByUrl('schools');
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
