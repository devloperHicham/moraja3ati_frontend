import { Component, OnInit, signal } from '@angular/core';
import { SharedModule } from '../../../../share/shared.model';
import { ConfigService } from '../../../../services/config.service';
import { AffectStudentService } from '../../services/affect-student.service';
import { ActivatedRoute, Router } from '@angular/router';
import {
  AbstractControl,
  FormArray,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { GroupeService } from '../../../settings/services/groupe.service';
import { ApiResponse } from '../../../../model/api-response';
import { Groupe } from '../../../settings/models/groupe';
import { AffectStudent } from '../../models/affect-student';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-edit-affect-student',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './edit-affect-student.component.html',
  styleUrl: './edit-affect-student.component.css',
})
export class EditAffectStudentComponent implements OnInit {
  form!: FormGroup;
  submitted = false;
  groupe = signal<Groupe | null>(null);
  classes = signal<AffectStudent[]>([]);

  groupes: Groupe[] = [];
  isAllSelected = false;

  constructor(
    private affectStudentService: AffectStudentService,
    private configService: ConfigService,
    private fb: FormBuilder,
    private groupeService: GroupeService,
    private actRoute: ActivatedRoute,
    private router: Router,
    private spinner: NgxSpinnerService,
  ) {}

  ngOnInit(): void {
    const id = +this.actRoute.snapshot.paramMap.get('id')!;
    this.fetchData();
    this.getGroupes();
    this.form = this.fb.group({
      groupe_new_id: ['', [Validators.required]],
      student_id: this.fb.array([], [Validators.required]), // Initialize as FormArray // Initialize as FormArray
      groupe_old_id: [id],
    });
  }

  //@return response()
  get f() {
    return this.form.controls;
  }

  fetchData() {
    const id = +this.actRoute.snapshot.paramMap.get('id')!; // Get id from route
    this.affectStudentService.show(id).subscribe({
      next: (data) => {
        if (data) {
          this.groupe.set(data.groupe);
          this.classes.set(data.classes);
        }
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
    console.log(this.form.value);
    this.spinner.show();
    this.affectStudentService.create(this.form.value).subscribe({
      next: (res: ApiResponse<void>) => {
        this.spinner.hide();
        if (res.success) {
          this.configService.showSuccessAlert(res.message || 'Action réussie.');
          this.router.navigateByUrl('affect-students');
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

  // In your component class
  onCheckboxChange(event: Event): void {
    const input = event.target as HTMLInputElement; // Ensure proper type casting
    const isChecked = input.checked;
    const studentId = input.value;
    const studentIdArray = this.form.get('student_id') as FormArray;

    if (isChecked) {
      // Add student ID to the form array
      studentIdArray.push(this.fb.control(studentId));
    } else {
      // Remove student ID from the form array
      const index = studentIdArray.controls.findIndex(
        (control: AbstractControl) => control.value === studentId,
      );
      if (index !== -1) {
        studentIdArray.removeAt(index);
      }
    }
  }

  selectAll(event: Event): void {
    const checkbox = event.target as HTMLInputElement;
    const isChecked = checkbox.checked;
    const groupeIdArray = this.form.get('student_id') as FormArray;
    this.isAllSelected = isChecked;

    if (isChecked) {
      const selectedIds = new Set(groupeIdArray.value as string[]);
      // Add all groupe IDs that are not already selected
      this.groupes.forEach((groupe: { id: number }) => {
        const id = groupe.id.toString();
        if (!selectedIds.has(id)) {
          groupeIdArray.push(this.fb.control(id));
        }
      });
    } else {
      // Clear the form array
      groupeIdArray.clear();
    }
  }

  private getGroupes(): void {
    this.groupeService.getAll().subscribe({
      next: (data: Groupe[]) => {
        this.groupes = data;
      },
      error: () => {
        this.configService.showErrorAlert(
          'Une erreur est survenue lors de la récupération des donnes.',
        );
      },
    });
  }
}
