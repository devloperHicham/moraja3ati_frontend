import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SharedModule } from '../../../../share/shared.model';
import { ConfigService } from '../../../../services/config.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { ActivatedRoute, Router } from '@angular/router';
import { DeponseService } from '../../services/deponse.service';
import { TypeDeponseService } from '../../../settings/services/type-deponse.service';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { TypeDeponse } from '../../../settings/models/type-deponse';
import { Deponse } from '../../models/deponse';
import { ApiResponse } from '../../../../model/api-response';

@Component({
  selector: 'app-edit-deponses',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './edit-deponses.component.html',
  styleUrl: './edit-deponses.component.css',
})
export class EditDeponsesComponent implements OnInit {
  // Properties
  form!: FormGroup;
  submitted = false;
  typeDeponses: TypeDeponse[] = [];
  selectedImage: File | null = null;
  imageName: string | null = null;
  imageData: SafeResourceUrl | null = null;
  fileType: 'image' | 'pdf' | null = null;

  // Constructor with dependency injection
  constructor(
    private fb: FormBuilder,
    private configService: ConfigService,
    private deponseService: DeponseService,
    private typeDeponseService: TypeDeponseService,
    private router: Router,
    private spinner: NgxSpinnerService,
    private actRoute: ActivatedRoute,
    private sanitizer: DomSanitizer,
  ) {}

  // Lifecycle hook: ngOnInit
  ngOnInit(): void {
    this.buildForm();
    this.getData();
    this.getTypeDeponses();
  }

  // Method to build the form
  buildForm(): void {
    // Initializing the form group
    this.form = this.fb.group({
      benefit: [
        '',
        [
          Validators.required,
          Validators.pattern('^([a-zA-ZêéèëàöÉÈÊÀÖËç\\ ]{4,45})$'),
        ],
      ],
      price: [
        '',
        [Validators.required, Validators.pattern('^([0-9.,]{1,8})$')],
      ],
      motif: [
        '',
        [
          Validators.required,
          Validators.pattern(
            '^([a-zA-ZêéèëàöÉÈÊÀÖËç0-9]{1}[a-zA-ZêéèëàöÉÈÊÀÖËç0-9 ]{4,255})$',
          ),
        ],
      ],
      kind_payment: [1, [Validators.required, Validators.required]],
      type_deponse_id: ['', [Validators.required]],
      date: ['', [Validators.required]],
      code_viresment_cheque: [''],
      image: [''],
    });
  }

  // Getter for accessing form controls
  get f() {
    return this.form.controls;
  }
  getData() {
    const id = +this.actRoute.snapshot.paramMap.get('id')!;
    this.deponseService.show(id).subscribe({
      next: (data: Deponse | null) => {
        if (!data) {
          this.router.navigateByUrl('deponses');
          return;
        }
        const imageUrl = data.image
          ? this.configService.URL_FILE + `deponses/${data.image}`
          : '';
        this.imageData =
          this.sanitizer.bypassSecurityTrustResourceUrl(imageUrl);
        this.fileType = this.getFileType(imageUrl);

        this.form.patchValue({
          benefit: data.benefit,
          price: data.price,
          motif: data.motif,
          kind_payment: data.kind_payment,
          type_deponse_id: data.type_deponse_id,
          date: data.date,
          code_viresment_cheque: data.code_viresment_cheque,
        });
      },
      error: () => {
        this.configService.showErrorAlert(
          'Une erreur est survenue lors de la récupération des donnes.',
        );
      },
    });
  }

  getFileType(url: string): 'image' | 'pdf' | null {
    if (!url) return null;
    if (url.endsWith('.pdf')) {
      return 'pdf';
    } else if (url.match(/\.(jpeg|jpg|gif|png|JPEG|JPG|GIF|PNG)$/) != null) {
      return 'image';
    }
    return null;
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
    const id = +this.actRoute.snapshot.paramMap.get('id')!;
    this.spinner.show(); /** spinner starts on init */
    const formData = new FormData();

    // Append form data to FormData object
    formData.append('benefit', this.form.value.benefit);
    formData.append('price', this.form.value.price);
    formData.append('date', this.form.value.date);
    formData.append('motif', this.form.value.motif);
    formData.append('kind_payment', this.form.value.kind_payment);
    formData.append('type_deponse_id', this.form.value.type_deponse_id);
    formData.append(
      'code_viresment_cheque',
      this.form.value.code_viresment_cheque,
    );

    if (this.selectedImage) {
      formData.append('image', this.selectedImage);
    }
    this.deponseService.update(id, formData).subscribe({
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
  system(event: Event): void {
    const target = event.target as HTMLSelectElement;
    this.form.get('type_deponse_id')?.setValue(target.value);
  }

  // Method to handle file change event
  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;

    if (input?.files && input.files.length > 0) {
      this.selectedImage = input.files[0];
    }
  }
  getTypeDeponses(): void {
    this.typeDeponseService.getAll().subscribe({
      next: (data: TypeDeponse[]) => {
        this.typeDeponses = data;
      },
      error: () => {
        this.configService.showErrorAlert(
          'Une erreur est survenue lors de la récupération des donnes.',
        );
      },
    });
  }
}
