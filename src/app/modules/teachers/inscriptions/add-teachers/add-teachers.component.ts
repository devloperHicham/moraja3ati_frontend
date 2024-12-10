import { Component, OnInit } from '@angular/core';
import {
  AbstractControl,
  FormArray,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { TeacherService } from '../../services/teacher.service';
import { SharedModule } from '../../../../share/shared.model';
import { NgxSpinnerService } from 'ngx-spinner';
import { MatiereService } from '../../../settings/services/matiere.service';
import { ConfigService } from '../../../../services/config.service';
import { Matiere } from '../../../settings/models/matiere';
import { ApiResponse } from '../../../../model/api-response';

@Component({
  selector: 'app-add-teachers',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './add-teachers.component.html',
  styleUrl: './add-teachers.component.css',
})
export class AddTeachersComponent implements OnInit {
  form!: FormGroup;
  submitted = false;
  matiers: Matiere[] = [];
  selectedImage: File | null = null;

  constructor(
    private fb: FormBuilder,
    private spinner: NgxSpinnerService,
    private teacherService: TeacherService,
    private configService: ConfigService,
    private matiereService: MatiereService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.getMatiers(); //this for display data
    this.form = this.fb.group({
      full_name: [
        '',
        [
          Validators.required,
          Validators.pattern('^([a-zA-ZêéèëàöÉÈÊÀÖËç\\ ]{8,45})$'),
        ],
      ],
      phone: [
        '',
        [Validators.required, Validators.pattern('^(0{1}[5678]{1}[0-9]{8})$')],
      ],
      email: [
        '',
        [
          Validators.pattern(
            '^[a-zA-ZêéèëàöÉÈÊÀÖË0-9\\-_.]+@[a-zA-ZêéèëàöÉÈÊÀÖË0-9\\-_.]+\\.[a-z]{2,3}$',
          ),
        ],
      ],
      address: [
        '',
        [
          Validators.required,
          Validators.pattern(
            '^([a-zA-ZêéèëàöÉÈÊÀÖËç0-9]{1}[a-zA-ZêéèëàöÉÈÊÀÖËç0-9 ]{3,255})$',
          ),
        ],
      ],
      sexe: ['', [Validators.required]],
      active: [1, [Validators.required]],
      date_fonction: [''],
      image: [''],
      matiere_id: this.fb.array([], Validators.required), // Initialize as FormArray // Initialize as FormArray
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
    this.form.value.matiere_id.forEach((matiereId: FormGroup) => {
      formData.append('matiere_id[]', matiereId.value);
    });
    this.teacherService.create(formData).subscribe({
      next: (res: ApiResponse<void>) => {
        this.spinner.hide();
        if (res.success) {
          this.configService.showSuccessAlert(res.message || 'Action réussie.');
          this.router.navigateByUrl('teachers');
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
    const target = val.target as HTMLSelectElement;
    this.form.get('system')?.setValue(target.value);
  }

  getMatiers(): void {
    this.matiereService.getAll().subscribe({
      next: (data: Matiere[]) => {
        this.matiers = data;
      },
      error: () => {
        this.configService.showErrorAlert(
          'Une erreur est survenue lors de la récupération des donnes.',
        );
      },
    });
  }
  // Function to handle image upload and set it to the form control
  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input?.files && input.files.length > 0) {
      const file = input.files[0];
      this.selectedImage = file;
    } else {
      console.warn('Aucun fichier sélectionné.');
    }
  }
  // In your component class
  onCheckboxChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    const isChecked = input.checked;
    const matiereId = input.value;
    const matiereIdArray = this.form.get('matiere_id') as FormArray;

    if (isChecked) {
      // Ajouter l'ID de la matière dans le tableau
      matiereIdArray.push(this.fb.control(matiereId));
    } else {
      // Supprimer l'ID de la matière du tableau
      const index = matiereIdArray.controls.findIndex(
        (control: AbstractControl) => control.value === matiereId,
      );
      if (index !== -1) {
        matiereIdArray.removeAt(index);
      }
    }
  }
}
