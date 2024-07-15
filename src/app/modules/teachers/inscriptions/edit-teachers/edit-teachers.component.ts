import { Component, Inject } from '@angular/core';
import { TeacherService } from '../../services/teacher.service';
import { SharedModule } from '../../../../share/shared.model';
import { MatiereService } from '../../../settings/services/matiere.service';
import { ConfigService } from '../../../../services/config.service';
import { Matiere } from '../../../settings/models/matiere';
import { NgxSpinnerService } from 'ngx-spinner';
import { AbstractControl, FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-edit-teachers',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './edit-teachers.component.html',
  styleUrl: './edit-teachers.component.css'
})
export class EditTeachersComponent {
  
  private spinner = Inject(NgxSpinnerService);
  private fb = Inject(FormBuilder);
  private teacherService = Inject(TeacherService);
  private configService = Inject(ConfigService);
  private actRoute = Inject(ActivatedRoute);
  private matiereService = Inject(MatiereService);
  private router = Inject(Router);
  form!: FormGroup;
  submitted = false;
  matiers: Matiere[] = []; // Mettez le type correct ici
  selectedImage: File | null = null;
  imageName: string | null = null;
  imageData: string | null = null;

  constructor() { }

  ngOnInit(): void {
    this.initializeForm();
    this.getMatiers(); //this for display data
    this.getData();
  }
  //@return response()
  initializeForm(): void {
    this.form = this.fb.group({
      full_name: ['', [Validators.required, Validators.pattern("^([a-zA-ZêéèëàöÉÈÊÀÖËç\\ ]{8,45})$")]],
      phone: ['', [Validators.required, Validators.pattern("^(0{1}[5678]{1}[0-9]{8})$")]],
      email: ['', [Validators.pattern("^[a-zA-ZêéèëàöÉÈÊÀÖË0-9\-_.]+@[a-zA-ZêéèëàöÉÈÊÀÖË0-9\-_.]+\.[a-z]{2,3}$")]],
      address: ['', [Validators.required, Validators.pattern("^([a-zA-ZêéèëàöÉÈÊÀÖËç0-9]{1}[a-zA-ZêéèëàöÉÈÊÀÖËç0-9\-\.\'\°\_\:\,\(\)\+\;\ ]{4,255})$")]],
      sexe: ['', [Validators.required]],
      active: ['', [Validators.required]],
      date_fonction: [''],
      image: [''],
      matiere_id: this.fb.array([]) // Initialize as FormArray // Initialize as FormArray 
    });
  }
  //@return response()
  get f() {
    return this.form.controls;
  }

  getData() {
    let id = this.actRoute.snapshot.paramMap.get('id');

    this.teacherService.affectTeachers(id).subscribe((response:any) => {
      if (response.success) {
        const teacherMatiereIds = response.data.map((item: any) => item.matiere_id);

        if (teacherMatiereIds.length > 0) {
          const matiereIdFormArray = this.form.get('matiere_id') as FormArray;
          teacherMatiereIds.forEach((matiereId: any) => {
            matiereIdFormArray.push(this.fb.control(matiereId));
          });
          this.matiereService.getAll().subscribe((responseMatieres: any) => {
            if (responseMatieres.success) {
              const matieres = responseMatieres.data;
              if (Array.isArray(matieres)) {
                this.matiers = matieres.map(matiere => ({ ...matiere, checked: teacherMatiereIds.includes(matiere.id) }));
              }
            }
          });
        }
      }
    });

    // Récupérer le nom complet de l'enseignant
    this.teacherService.show(id).subscribe((teacherData:any) => {
      this.imageData = teacherData.data['image'] ? this.configService.URL_FILE + `teachers/${teacherData.data['image']}` : '';
      this.form.patchValue({
        full_name: teacherData.data['full_name'],
        phone: teacherData.data['phone'],
        email: teacherData.data['email'],
        sexe: teacherData.data['sexe'],
        address: teacherData.data['address'],
        date_fonction: teacherData.data['date_fonction'],
        active: teacherData.data['active']
      });
    });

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
      let id = this.actRoute.snapshot.paramMap.get('id');
      return this.teacherService.update(id, formData).subscribe((res: any) => {
        if (res == 500) {
          this.configService.showErrorAlert('Erreur Les données ne sont pas enregistrées');
        }
        if (res == 404) {
          this.configService.showErrorAlert('Error verifier type de la saise ou Déja exist');
        }
        if (res == 200) {
          this.configService.showSuccessAlert('La modification avec enregistrement effectuée.');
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
      // Add matiere ID to the form array if it doesn't already exist
      let exists = matiereIdArray.controls.some(control => control.value === matiereId);
      if (!exists) {
        matiereIdArray.push(this.fb.control(matiereId));
      }
    } else {
      // Remove matiere ID from the form array
      const index = matiereIdArray.controls.findIndex((control: AbstractControl) => { return control.value == matiereId; });
      if (index !== -1) {
        matiereIdArray.removeAt(index);
      }
    }
  }
}
