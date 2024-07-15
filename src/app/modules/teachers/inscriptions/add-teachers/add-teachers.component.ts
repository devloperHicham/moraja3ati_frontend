import { Component, Inject } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, FormGroup, Validators} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TeacherService } from '../../services/teacher.service';
import { SharedModule } from '../../../../share/shared.model';
import { NgxSpinnerService } from 'ngx-spinner';
import { MatiereService } from '../../../settings/services/matiere.service';
import { ConfigService } from '../../../../services/config.service';

@Component({
  selector: 'app-add-teachers',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './add-teachers.component.html',
  styleUrl: './add-teachers.component.css'
})
export class AddTeachersComponent {
  private spinner = Inject(NgxSpinnerService);
  private fb = Inject(FormBuilder);
  private teacherService = Inject(TeacherService);
  private configService = Inject(ConfigService);
  private actRoute = Inject(ActivatedRoute);
  private matiereService = Inject(MatiereService);
  private router = Inject(Router);

  form!: FormGroup;
  submitted = false;
  matiers: any = [];
  selectedImage: File | null = null;

  constructor() { }

  ngOnInit(): void {
    this.getMatiers(); //this for display data
    this.form = this.fb.group({
      full_name: ['', [Validators.required, Validators.pattern("^([a-zA-ZêéèëàöÉÈÊÀÖËç\\ ]{8,45})$")]],
      phone: ['', [Validators.required, Validators.pattern("^(0{1}[5678]{1}[0-9]{8})$")]],
      email: ['', [Validators.pattern("^[a-zA-ZêéèëàöÉÈÊÀÖË0-9\-_.]+@[a-zA-ZêéèëàöÉÈÊÀÖË0-9\-_.]+\.[a-z]{2,3}$")]],
      address: ['', [Validators.required, Validators.pattern("^([a-zA-ZêéèëàöÉÈÊÀÖËç0-9]{1}[a-zA-ZêéèëàöÉÈÊÀÖËç0-9\-\.\'\°\_\:\,\(\)\+\;\ ]{4,255})$")]],
      sexe: ['', [Validators.required]],
      active: [1, [Validators.required]],
      date_fonction: [''],
      image: [''],
      matiere_id: this.fb.array([], Validators.required) // Initialize as FormArray // Initialize as FormArray 
    });
  }
  //@return response()
  get f() {
    return this.form.controls;
  }
  //set data to insert in database
  submit() {
    this.submitted = true;
    if (!this.form.valid) {
      return false;
    } else {
      this.spinner.show();/** spinner starts on init */

      const formData = new FormData();
      formData.append('sexe', this.form.value.sexe);
      formData.append('full_name', this.form.value.full_name);
      formData.append('phone', this.form.value.phone);
      formData.append('email', this.form.value.email);
      formData.append('address', this.form.value.address);
      formData.append('date_fonction', this.form.value.date_fonction);
      formData.append('active', this.form.value.active);
      if (this.selectedImage) {
        formData.append('image', this.selectedImage);
      }
      // Append matiere_id values individually
      this.form.value.matiere_id.forEach((matiereId: any) => {
        formData.append('matiere_id[]', matiereId);
      });

      return this.teacherService.create(formData).subscribe((res: any) => {
        if (res == 500) {
          this.configService.showErrorAlert('Erreur Les données ne sont pas enregistrées');
        }
        if (res == 404) {
          this.configService.showErrorAlert('Error verifier type de la saise ou Déja exist');
        }
        if (res == 200) {
          this.configService.showSuccessAlert('Enregistrement effectuée');
          //this route for go back to index after insert data
          this.router.navigateByUrl('teachers');
        }
      })
    }
  }
  system(val: any) {
    this.form.get('system')?.setValue(val.target.value);
  }
  getMatiers() {
    this.matiereService.getAll().subscribe((data: any) => {
      this.matiers = data.data;
    });
  }
  // Function to handle image upload and set it to the form control
  onFileChange(event: any) {
    if (event.target.files && event.target.files.length > 0) {
      const file = event.target.files[0];
      this.selectedImage = file;
    }
  }
  // In your component class
  onCheckboxChange(event: any) {
    const isChecked = event.target.checked;
    const matiereId = event.target.value;
    const matiereIdArray = this.form.get('matiere_id') as FormArray;

    if (isChecked) {
      // Add matiere ID to the form array
      matiereIdArray.push(this.fb.control(matiereId));
    } else {
      // Remove matiere ID from the form array
      const index = matiereIdArray.controls.findIndex((control: AbstractControl) => control.value === matiereId);
      if (index !== -1) {
        matiereIdArray.removeAt(index);
      }
    }
  }

}
