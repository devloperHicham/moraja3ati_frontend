import { Component, OnInit } from '@angular/core';
import { SharedModule } from '../../../../share/shared.model';
import { Config } from 'datatables.net';
import { ConfigService } from '../../../../services/config.service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgxSpinnerService } from 'ngx-spinner';
import { DataService } from '../../../../services/data.service';
import { AbsStudentService } from '../../services/abs-student.service';
import { ApiResponse } from '../../../../model/api-response';
import { AbsStudent } from '../../models/abs-student';
import { Subject, takeUntil } from 'rxjs';
import { Groupe } from '../../../settings/models/groupe';

@Component({
  selector: 'app-edit-abs-student',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './edit-abs-student.component.html',
  styleUrl: './edit-abs-student.component.css',
})
export class EditAbsStudentComponent implements OnInit {
  form!: FormGroup;
  submitted = false;
  absStudent: AbsStudent[] = [];
  dtOptions: Config = {};
  loading = false;
  groupes: Groupe[] = [];
  groupId!: number;
  date!: string;
  isAllSelected = false;
  private destroy$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private absStudentService: AbsStudentService,
    private dataService: DataService,
    private actRoute: ActivatedRoute,
    private configService: ConfigService,
    private router: Router,
    private spinner: NgxSpinnerService,
  ) {}

  ngOnInit(): void {
    this.groupId = this.dataService.getGroupeId();
    this.date = this.dataService.getDate();
    this.initializeForm();
    this.initializeDataTableOptions();
    this.fetchdata();
  }
  initializeForm(): void {
    this.form = this.fb.group({
      groupe_id: [this.groupId],
      student_id: this.fb.array([], [Validators.required]), // Initialize as FormArray // Initialize as FormArray
      date: [this.date],
    });
  }
  private initializeDataTableOptions(): void {
    this.dtOptions = {
      pagingType: 'full_numbers',
      pageLength: 15,
      processing: true,
      lengthMenu: [15, 30, 45],
      order: [[1, 'desc']],
      language: {
        search: 'Rechercher:',
        lengthMenu: 'Afficher _MENU_ entrées',
        info: 'Affichage de _START_ à _END_ sur _TOTAL_ entrées',
        paginate: {
          first: 'Premier',
          last: 'Dernier',
          next: 'Suivant',
          previous: 'Précédent',
        },
      },
    };
  }

  private fetchdata(): void {
    this.loading = true;
    this.absStudentService
      .getAll()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: AbsStudent[]) => {
          this.absStudent = data;
          this.loading = false;
        },
        error: () => {
          this.loading = false;
          this.configService.showErrorAlert(
            "Une erreur s'est produite lors du chargement des data.",
          );
        },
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

    this.spinner.show(); /** spinner starts on init */
    const id = +this.actRoute.snapshot.paramMap.get('id')!;
    this.absStudentService.update(id, this.form.value).subscribe({
      next: (res: ApiResponse<void>) => {
        this.spinner.hide();
        if (res.success) {
          this.configService.showSuccessAlert(res.message || 'Action réussie.');
          this.router.navigateByUrl('abs-students');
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
  onCheckboxChange(event: Event): void {
    const checkbox = event.target as HTMLInputElement;
    const isChecked = checkbox.checked;
    const groupeId = checkbox.value;
    const groupeIdArray = this.form.get('student_id') as FormArray;

    if (isChecked) {
      if (
        !groupeIdArray.controls.some((control) => control.value === groupeId)
      ) {
        groupeIdArray.push(this.fb.control(groupeId));
      }
    } else {
      // Remove the group ID from the array if it exists
      const index = groupeIdArray.controls.findIndex(
        (control) => control.value === groupeId,
      );
      if (index !== -1) {
        groupeIdArray.removeAt(index);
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
}
