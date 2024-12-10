import { Component, OnDestroy, OnInit } from '@angular/core';
import { SharedModule } from '../../../../share/shared.model';
import { Config } from 'datatables.net';
import { ConfigService } from '../../../../services/config.service';
import { AffectStudentService } from '../../services/affect-student.service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { GroupeService } from '../../../settings/services/groupe.service';
import { ApiResponse } from '../../../../model/api-response';
import { Groupe } from '../../../settings/models/groupe';
import { AffectStudent } from '../../models/affect-student';
import { Subject, takeUntil } from 'rxjs';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-edit-affect-student',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './edit-affect-student.component.html',
  styleUrl: './edit-affect-student.component.css',
})
export class EditAffectStudentComponent implements OnInit, OnDestroy {
  form!: FormGroup;
  submitted = false;
  affectStudent: AffectStudent[] = [];
  groupes: Groupe[] = [];
  isAllSelected = false;
  dtOptions: Config = {};
  loading = false;
  private destroy$ = new Subject<void>();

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
    this.initializeDataTableOptions();
    this.initializeForm();
    this.fetchData();
    this.getGroupes();
  }
  //@return response()
  initializeForm(): void {
    const id = this.actRoute.snapshot.paramMap.get('id');
    this.form = this.fb.group({
      new_groupe_id: ['', [Validators.required]],
      student_id: this.fb.array([], [Validators.required]), // Initialize as FormArray // Initialize as FormArray
      old_groupe_id: [id],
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

  private fetchData(): void {
    const id = +this.actRoute.snapshot.paramMap.get('id')!;
    this.loading = true;
    this.affectStudentService
      .show(id)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: AffectStudent[]) => {
          this.affectStudent = data || [];
          this.loading = false;
        },
        error: () => {
          this.loading = false;
          this.configService.showErrorAlert(
            "Une erreur s'est produite lors du chargement des écoles.",
          );
        },
      });
  }
  //@return response()
  get f() {
    return this.form.controls;
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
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
  // Method to get all groupes
  private getGroupes(): void {
    this.groupeService.getAll().subscribe({
      next: (data: Groupe[]) => {
        this.groupes = data;
      },
      error: () => {
        this.configService.showErrorAlert(
          "Une erreur s'est produite lors du chargement des écoles.",
        );
      },
    });
  }
}
