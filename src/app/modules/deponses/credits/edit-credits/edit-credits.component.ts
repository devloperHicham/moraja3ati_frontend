import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SharedModule } from '../../../../share/shared.model';
import { ConfigService } from '../../../../services/config.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { ActivatedRoute, Router } from '@angular/router';
import { CreditService } from '../../services/credit.service';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-edit-credits',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './edit-credits.component.html',
  styleUrl: './edit-credits.component.css'
})
export class EditCreditsComponent {
  // Properties
  form!: FormGroup;
  submitted = false;
  subjectData: any[] = [];
  selectedImage: File | null = null;
  imageName: string | null = null;
  imageData: SafeResourceUrl | null = null;
  fileType: 'image' | 'pdf' | null = null;

  // Constructor with dependency injection
  constructor(
    private fb: FormBuilder,
    private configService: ConfigService,
    private creditService: CreditService,
    private router: Router,
    private spinner: NgxSpinnerService,
    private actRoute: ActivatedRoute,
    private sanitizer: DomSanitizer
  ) { }

  // Lifecycle hook: ngOnInit
  ngOnInit(): void {
    this.buildForm();
    this.getData();
  }

  // Method to build the form
  buildForm(): void {
    // Initializing the form group
    this.form = this.fb.group({
      benefit: ['', [Validators.required, Validators.pattern("^([a-zA-ZêéèëàöÉÈÊÀÖËç\\ ]{4,45})$")]],
      price: ['', [Validators.required, Validators.pattern("^([0-9\.\,]{1,8})$")]],
      obs: ['', [Validators.required, Validators.pattern("^([a-zA-ZêéèëàöÉÈÊÀÖËç0-9]{1}[a-zA-ZêéèëàöÉÈÊÀÖËç0-9\-\.\'\°\_\:\,\(\)\+\;\ ]{4,255})$")]],
      kind_payment: [1, [Validators.required, Validators.required]],
      date: ['', [Validators.required]],
      code_viresment_cheque: ['', [Validators.pattern("^([0-9]{10,25})$")]],
      image: ['']
    });
  }

  // Getter for accessing form controls
  get f() {
    return this.form.controls;
  }

  getData() {
    let id = this.actRoute.snapshot.paramMap.get('id');
    // Récupérer le nom complet de credit
    this.creditService.show(id).subscribe((creditData) => {
      const imageUrl = creditData.data['image'] ? this.configService.URL_FILE + `credits/${creditData.data['image']}` : '';
      this.imageData = this.sanitizer.bypassSecurityTrustResourceUrl(imageUrl);
      this.fileType = this.getFileType(imageUrl);

      this.form.patchValue({
        benefit: creditData.data['benefit'],
        price: creditData.data['price'],
        obs: creditData.data['obs'],
        kind_payment: creditData.data['kind_payment'],
        date: creditData.data['date'],
        code_viresment_cheque: creditData.data['code_viresment_cheque']
      });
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
  submit() {
    this.submitted = true;
    if (!this.form.valid) {
      return false;
    } else {
      let id = this.actRoute.snapshot.paramMap.get('id');
      this.spinner.show();/** spinner starts on init */
      const formData = new FormData();

      // Append form data to FormData object
      formData.append('benefit', this.form.value.benefit);
      formData.append('price', this.form.value.price);
      formData.append('date', this.form.value.date);
      formData.append('obs', this.form.value.obs);
      formData.append('kind_payment', this.form.value.kind_payment);
      formData.append('code_viresment_cheque', this.form.value.code_viresment_cheque);

      if (this.selectedImage) {
        formData.append('image', this.selectedImage);
      }
      return this.creditService.update(id, formData).subscribe((res: any) => {
        if (res == 500) {
          this.configService.showErrorAlert('Erreur Les données ne sont pas enregistrées');
        }
        if (res == 404) {
          this.configService.showErrorAlert('Error verifier type de la saise ou Déja exist');
        }
        if (res == 200) {
          this.configService.showSuccessAlert('Enregistrement effectuée.');
          //this route for go back to index after insert data
          this.router.navigateByUrl('credits');
        }
      })
    }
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
}
