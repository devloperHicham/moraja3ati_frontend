import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SharedModule } from '../../../../share/shared.model';
import { ConfigService } from '../../../../services/config.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { Router } from '@angular/router';
import { CreditService } from '../../services/credit.service';
import { ApiResponse } from '../../../../model/api-response';

@Component({
  selector: 'app-add-credits',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './add-credits.component.html',
  styleUrl: './add-credits.component.css',
})
export class AddCreditsComponent implements OnInit {
  // Properties
  form!: FormGroup;
  submitted = false;
  selectedImage: File | null = null;

  // Constructor with dependency injection
  constructor(
    private fb: FormBuilder,
    private configService: ConfigService,
    private creditService: CreditService,
    private router: Router,
    private spinner: NgxSpinnerService,
  ) {}

  // Lifecycle hook: ngOnInit
  ngOnInit(): void {
    this.buildForm();
  }

  // Method to build the form
  buildForm(): void {
    // Initializing the form group
    this.form = this.fb.group({
      benefit: [
        '',
        [
          Validators.required,
          Validators.pattern('^([a-zA-ZêéèëàöÉÈÊÀÖËç ]{4,45})$'),
        ],
      ],
      price: ['', [Validators.required, Validators.pattern('^([0-9]{1,8})$')]],
      obs: [
        '',
        [
          Validators.required,
          Validators.pattern(
            '^([a-zA-ZêéèëàöÉÈÊÀÖËç0-9]{1}[a-zA-ZêéèëàöÉÈÊÀÖËç0-9 ]{4,255})$',
          ),
        ],
      ],
      kind_payment: [1, [Validators.required]],
      date: ['', [Validators.required]],
      code_viresment_cheque: ['', [Validators.pattern('^([0-9]{10,25})$')]],
      image: [''],
    });
  }

  // Getter for accessing form controls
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
      return;
    }
    this.spinner.show();
    const formData = new FormData();
    // Append form data to FormData object
    formData.append('benefit', this.form.value.benefit);
    formData.append('price', this.form.value.price);
    formData.append('date', this.form.value.date);
    formData.append('obs', this.form.value.obs);
    formData.append('kind_payment', this.form.value.kind_payment);
    formData.append(
      'code_viresment_cheque',
      this.form.value.code_viresment_cheque,
    );

    if (this.selectedImage) {
      formData.append('image', this.selectedImage);
    }
    this.creditService.create(formData).subscribe({
      next: (res: ApiResponse<void>) => {
        this.spinner.hide();
        if (res.success) {
          this.configService.showSuccessAlert(res.message || 'Action réussie.');
          this.router.navigateByUrl('credits');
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
  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
  
    if (input?.files && input.files.length > 0) {
      this.selectedImage = input.files[0];
    }
  }
}
