import { Component, OnInit } from '@angular/core';
import { TeacherService } from '../../services/teacher.service';
import { SharedModule } from '../../../../share/shared.model';
import { MatiereService } from '../../../settings/services/matiere.service';
import { ConfigService } from '../../../../services/config.service';
import { Matiere } from '../../../settings/models/matiere';
import { NgxSpinnerService } from 'ngx-spinner';
import {
  AbstractControl,
  FormArray,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiResponse } from '../../../../model/api-response';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-edit-teachers',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './edit-teachers.component.html',
  styleUrl: './edit-teachers.component.css',
})
export class EditTeachersComponent implements OnInit {
  form!: FormGroup;
  submitted = false;
  matiers: Matiere[] = []; // Mettez le type correct ici
  selectedImage: File | null = null;
  imageName: string | null = null;
  imageData: string | null = null;

  constructor(
    private fb: FormBuilder,
    private matiereService: MatiereService,
    private spinner: NgxSpinnerService,
    private teacherService: TeacherService,
    private configService: ConfigService,
    private actRoute: ActivatedRoute,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.initializeForm();
    this.getMatiers(); //this for display data
    this.getData();
  }
  //@return response()
  initializeForm(): void {
    this.form = this.fb.group({
      full_name: [
        '',
        [
          Validators.required,
          Validators.pattern('^([a-zA-ZêéèëàöÉÈÊÀÖËç ]{8,45})$'),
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
            '^[a-zA-ZêéèëàöÉÈÊÀÖË0-9\\-_.]+@[a-zA-ZêéèëàöÉÈÊÀÖË0-9\\-_.]+.[a-z]{2,3}$',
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
      active: ['', [Validators.required]],
      date_fonction: [''],
      image: [''],
      matiere_id: this.fb.array([]), // Initialize as FormArray // Initialize as FormArray
    });
  }
  //@return response()
  get f() {
    return this.form.controls;
  }

  getData(): void {
    const id = +this.actRoute.snapshot.paramMap.get('id')!;
    forkJoin({
      affectedMatieres: this.teacherService.affectTeachers(id),
      teacherData: this.teacherService.show(id),
      allMatieres: this.matiereService.getAll(),
    }).subscribe({
      next: ({ affectedMatieres, teacherData, allMatieres }) => {
        // Extraire les data of teachers
        if (!teacherData) {
          this.router.navigateByUrl('teachers');
          return;
        }
        this.imageData = teacherData.image
          ? this.configService.URL_FILE + `teachers/${teacherData.image}`
          : '';
        this.form.patchValue({
          full_name: teacherData.full_name,
          phone: teacherData.phone,
          email: teacherData.email,
          sexe: teacherData.sexe,
          address: teacherData.address,
          date_fonction: teacherData.date_fonction,
          active: teacherData.active,
        });
        // Extraire les data of matiers
        const affectedMatiereIds = affectedMatieres.map(
          (item) => item.matiere_id,
        );
        const matiereIdFormArray = this.form.get('matiere_id') as FormArray;
        affectedMatiereIds.forEach((matiereId) => {
          matiereIdFormArray.push(this.fb.control(matiereId));
        });
        // Extraire les data of affectations
        this.matiers = allMatieres.map((matiere) => {
          const isChecked = affectedMatiereIds.includes(matiere.id);
          return {
            ...matiere,
            checked: isChecked,
          };
        });
      },
      error: () => {
        this.configService.showErrorAlert(
          'Une erreur est survenue lors de la récupération des données.',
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
    this.form.value.matiere_id.forEach((matiereId: string) => {
      formData.append('matiere_id[]', matiereId);
    });
    const id = +this.actRoute.snapshot.paramMap.get('id')!;
    this.teacherService.update(id, formData).subscribe({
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
  isChecked(matiereId: number): boolean {
    const matiereIdArray = this.form.get('matiere_id') as FormArray;
    return matiereIdArray.value.includes(matiereId);
  }
  onCheckboxChange(event: Event): void {
    const input = event.target as HTMLInputElement; // Ensure proper type casting
    const isChecked = input.checked; // Check the current state of the checkbox
    const matiereId = input.value; // Get the value of the checkbox (assuming it's a string)
    const matiereIdArray = this.form.get('matiere_id') as FormArray; // Get the FormArray instance

    const matiereIdValue = +matiereId; // Convert to a number if needed

    if (isChecked) {
      // Add matiere ID to the form array if not already present
      const isAlreadyInArray = matiereIdArray.controls.some(
        (control: AbstractControl) => control.value === matiereIdValue,
      );

      if (!isAlreadyInArray) {
        matiereIdArray.push(this.fb.control(matiereIdValue)); // Add the new control to the array
      }
    } else {
      // Remove matiere ID from the form array if it exists
      const index = matiereIdArray.controls.findIndex(
        (control: AbstractControl) => control.value === matiereIdValue,
      );

      if (index !== -1) {
        matiereIdArray.removeAt(index); // Remove the control at the found index
      }
    }
  }
}
