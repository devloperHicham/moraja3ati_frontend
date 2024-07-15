import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SharedModule } from '../../../../share/shared.model';
import { ConfigService } from '../../../../services/config.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { Router } from '@angular/router';
import { DeponseService } from '../../services/deponse.service';
import { TypeDeponseService } from '../../../settings/services/type-deponse.service';

@Component({
  selector: 'app-add-deponses',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './add-deponses.component.html',
  styleUrl: './add-deponses.component.css'
})
export class AddDeponsesComponent {
  // Properties
  form!: FormGroup;
  submitted = false;
  subjectData: any[] = [];
  typeDeponses: any[] = [];
  selectedImage: File | null = null;

  // Constructor with dependency injection
  constructor(
    private fb: FormBuilder,
    private configService: ConfigService,
    private deponseService: DeponseService,
    private typeDeponseService: TypeDeponseService,
    private router: Router,
    private spinner: NgxSpinnerService
  ) { }

  // Lifecycle hook: ngOnInit
  ngOnInit(): void {
    this.buildForm();
    this.getTypeDeponses();
  }

  // Method to build the form
  buildForm(): void {
    // Initializing the form group
    this.form = this.fb.group({
      benefit: ['', [Validators.required, Validators.pattern("^([a-zA-ZêéèëàöÉÈÊÀÖËç\\ ]{4,45})$")]],
      price: ['', [Validators.required, Validators.pattern("^([0-9]{1,8})$")]],
      motif: ['', [Validators.required, Validators.pattern("^([a-zA-ZêéèëàöÉÈÊÀÖËç0-9]{1}[a-zA-ZêéèëàöÉÈÊÀÖËç0-9\-\.\'\°\_\:\,\(\)\+\;\ ]{4,255})$")]],
      kind_payment: [1, [Validators.required, Validators.required]],
      type_deponse_id: ['', [Validators.required]],
      date: ['', [Validators.required]],
      code_viresment_cheque: [''],
      image: ['']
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
  submit() {
    this.submitted = true;
    if (!this.form.valid) {
      return false;
    } else {
      this.spinner.show();/** spinner starts on init */
      const formData = new FormData();

      // Append form data to FormData object
      formData.append('benefit', this.form.value.benefit);
      formData.append('price', this.form.value.price);
      formData.append('date', this.form.value.date);
      formData.append('motif', this.form.value.motif);
      formData.append('kind_payment', this.form.value.kind_payment);
      formData.append('type_deponse_id', this.form.value.type_deponse_id);
      formData.append('code_viresment_cheque', this.form.value.code_viresment_cheque);

      if (this.selectedImage) {
        formData.append('image', this.selectedImage);
      }
      return this.deponseService.create(formData).subscribe((res: any) => {
        if (res == 500) {
          this.configService.showErrorAlert('Erreur Les données ne sont pas enregistrées');
        }
        if (res == 404) {
          this.configService.showErrorAlert('Error verifier type de la saise ou Déja exist');
        }
        if (res == 200) {
          this.configService.showSuccessAlert('Enregistrement effectuée.');
          //this route for go back to index after insert data
          this.router.navigateByUrl('deponses');
        }
      })
    }
  }
  system(val: any) {
    this.form.get('type_deponse_id')?.setValue(val.target.value);
  }
  // Method to handle file change event
  onFileChange(event: any): void {
    if (event.target.files && event.target.files.length > 0) {
      const file = event.target.files[0];
      this.selectedImage = file;
    }
  }

  getDataDates(val: any, rowIndex: number): void {
    const id = val.target.value;
    // Update the form group for the specified row index
    const rowFormDate = this.subjectData.at(rowIndex);
    rowFormDate.get('date')?.setValue(id);
  }
  // Method to get all cycles
  getTypeDeponses(): void {
    this.typeDeponseService.getAll().subscribe((data: any) => {
      this.typeDeponses = data.data;
    });
  }
}
