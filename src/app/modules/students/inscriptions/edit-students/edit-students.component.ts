// Import statements for Angular modules and services
import { Component, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SharedModule } from '../../../../share/shared.model';
import { ConfigService } from '../../../../services/config.service';
import { StudentService } from '../../services/student.service';
import { GroupeService } from '../../../settings/services/groupe.service';
import { CycleService } from '../../../settings/services/cycle.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { ActivatedRoute, Router } from '@angular/router';
import { Cycle } from '../../../settings/models/cycle';
import { Level } from '../../../settings/models/level';
import { Groupe } from '../../../settings/models/groupe';
import { ApiResponse } from '../../../../model/api-response';
import { AffectTeacher } from '../../../teachers/models/affect-teacher';
import { MatiereStudent } from '../../models/matiere-student';
import { TeacherStudent } from '../../models/teacher-student';
import { forkJoin } from 'rxjs';
import { Classe } from '../../models/classe';
import Swal from 'sweetalert2';
import { ClasseService } from '../../services/classe.service';

// Component decorator
@Component({
  selector: 'app-edit-students',
  standalone: true,
  imports: [SharedModule], // Importing SharedModule
  templateUrl: './edit-students.component.html',
  styleUrl: './edit-students.component.css',
})

// Component class
export class EditStudentsComponent implements OnInit {
  // Properties
  form!: FormGroup;
  submitted = false;
  subjectData: FormGroup[] = [];
  cycles: Cycle[] = [];
  levels: Level[] = [];
  groupes: Groupe[] = [];
  classes = signal<Classe[]>([]);
  matieres: MatiereStudent[][] = [];
  teachers: TeacherStudent[][] = [];
  affectTeacher: AffectTeacher[] = [];
  selectedImage: File | null = null;
  imageName: string | null = null;
  imageData: string | null = null;

  // Constructor with dependency injection
  constructor(
    private fb: FormBuilder,
    private cycleService: CycleService,
    private groupeService: GroupeService,
    private configService: ConfigService,
    private studentService: StudentService,
    private classeService: ClasseService,
    private router: Router,
    private actRoute: ActivatedRoute,
    private spinner: NgxSpinnerService,
  ) {}

  // Lifecycle hook: ngOnInit
  ngOnInit(): void {
    this.getData();
    this.buildForm();
    this.getCycles();
    this.getGroupes();
  }

  // Method to build the form
  buildForm(): void {
    // Initializing the form group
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
      price: [0, [Validators.pattern('^([0-9]{1,8})$')]],
      email: [
        '',
        [
          Validators.pattern(
            '^[a-zA-ZêéèëàöÉÈÊÀÖË0-9-_.]+@[a-zA-ZêéèëàöÉÈÊÀÖË0-9-_.]+\\.[a-z]{2,3}$',
          ),
        ],
      ],
      address: [
        '',
        [
          Validators.pattern(
            "^([a-zA-ZêéèëàöÉÈÊÀÖËç0-9]{1}[a-zA-ZêéèëàöÉÈÊÀÖËç0-9.'°_:,()+; ]{3,255})$",
          ),
        ],
      ],
      sexe: ['', [Validators.required]],
      active: [1, [Validators.required]],
      cycle_id: ['', [Validators.required]],
      level_id: ['', [Validators.required]],
      image: [''],
      matiere_id: this.fb.array([]),
      teacher_id: this.fb.array([]),
      groupe_id: this.fb.array([]),
      price_classe: this.fb.array([]),
      date: this.fb.array([]),
    });
  }

  getData(): void {
    const id = +this.actRoute.snapshot.paramMap.get('id')!;
    forkJoin({
      studentData: this.studentService.show(id),
      matieresData: this.studentService.classe(id),
    }).subscribe({
      next: ({ studentData, matieresData }) => {
        // Extraire les data of teachers
        if (!studentData) {
          this.router.navigateByUrl('students');
          return;
        }
        this.imageData = studentData.image
          ? this.configService.URL_FILE + `students/${studentData.image}`
          : '';
        this.form.patchValue({
          full_name: studentData.full_name,
          phone: studentData.phone,
          email: studentData.email,
          sexe: studentData.sexe,
          address: studentData.address,
          active: studentData.active,
          price: studentData.price,
          cycle_id: studentData.cycle_id,
          level_id: studentData.level_id,
        });
        this.fetchLevels(studentData.cycle_id);
        // Extraire les data of matiers
        this.classes.set(matieresData);
      },
      error: () => {
        this.configService.showErrorAlert(
          'Une erreur est survenue lors de la récupération des données.',
        );
      },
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

  // Method to add a row to subject data
  addRow(): void {
    const newRow = this.fb.group({
      groupe_id: ['', Validators.required],
      matiere_id: ['', Validators.required],
      teacher_id: ['', Validators.required],
      price_classe: ['', Validators.required],
      date: ['', Validators.required],
    });
    this.subjectData.push(newRow);
  }

  // Method to remove a row from subject data
  removeRow(index: number): void {
    this.subjectData.splice(index, 1);
  }

  submit(): void {
    const id = +this.actRoute.snapshot.paramMap.get('id')!;
    this.submitted = true;
    if (this.form.invalid && this.subjectData.length === 0) {
      this.configService.showErrorAlert(
        'Veuillez corriger les erreurs dans le formulaire.',
      );
      return;
    }
    let hasEmptyFields = false; // Reset the flag

    // Check each row for empty fields
    this.subjectData.forEach((row: FormGroup) => {
      if (
        row.value.groupe_id === '' ||
        row.value.matiere_id === '' ||
        row.value.teacher_id === '' ||
        row.value.date === '' ||
        row.value.price_classe === ''
      ) {
        hasEmptyFields = true;
        return; // Exit the loop as soon as an empty field is found
      }
    });

    if (hasEmptyFields) {
      this.configService.showErrorAlert(
        'Veuillez remplir tous les champs des matières.',
      );
      return; // Stop the form submission
    }

    this.spinner.show();
    const formData = new FormData();

    // Append form data to FormData object
    formData.append('sexe', this.form.value.sexe);
    formData.append('full_name', this.form.value.full_name);
    formData.append('phone', this.form.value.phone);
    formData.append('email', this.form.value.email);
    formData.append('address', this.form.value.address);
    formData.append('cycle_id', this.form.value.cycle_id);
    formData.append('level_id', this.form.value.level_id);
    formData.append('price', this.form.value.price);
    formData.append('active', this.form.value.active);

    if (this.selectedImage) {
      formData.append('image', this.selectedImage);
    }
    // Append matiers values directly
    this.subjectData.forEach((dataId: FormGroup) => {
      formData.append(`groupe_id[]`, dataId.value.groupe_id);
      formData.append(`matiere_id[]`, dataId.value.matiere_id);
      formData.append(`teacher_id[]`, dataId.value.teacher_id);
      formData.append(`date[]`, dataId.value.date);
      formData.append('price_classe[]', dataId.value.price_classe);
    });

    this.studentService.update(id, formData).subscribe({
      next: (res: ApiResponse<void>) => {
        this.spinner.hide();
        if (res.success) {
          this.configService.showSuccessAlert(res.message || 'Action réussie.');
          this.router.navigateByUrl('students');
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

  // Method to handle file change event

  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedImage = input.files[0];
    }
  }

  getDataGroupes(event: Event, index: number): void {
    const val = event.target as HTMLInputElement;
    const id = parseInt(val.value);

    // Fetch data for the selected groupe including price and date
    this.groupeService.show(id).subscribe({
      next: (data: Groupe | null) => {
        if (!data) {
          this.router.navigateByUrl('students');
          return;
        }

        const matiere = {
          id: data.matiere_id,
          name: data.matiere_name,
        };

        const teacher = {
          id: data.teacher_id,
          full_name: data.teacher_name,
        };

        // Assuming you have matiers and teachers as 2D arrays
        this.matieres[index] = [matiere];
        this.teachers[index] = [teacher];

        // Update the form group for the specified row index
        const rowFormGroup = this.subjectData.at(index);
        if (rowFormGroup) {
          rowFormGroup.patchValue({
            groupe_id: data.id,
            matiere_id: data.matiere_id,
            teacher_id: data.teacher_id,
            date: this.configService.getTodayDate(),
          });
        }
      },
      error: () => {
        this.configService.showErrorAlert(
          'Une erreur est survenue lors de la récupération des donnes.',
        );
      },
    });
  }

  getDataDates(val: Event, rowIndex: number): void {
    const target = val.target as HTMLInputElement;
    const id = target.value;
    // Update the form group for the specified row index
    const rowFormDate = this.subjectData.at(rowIndex);
    if (rowFormDate) {
      rowFormDate.get('date')?.setValue(id);
    }
  }

  getDataPrices(val: Event, rowIndex: number): void {
    const target = val.target as HTMLInputElement;
    const id = parseInt(target.value);
    // Update the form price_classe for the specified row index
    const rowFormPrice = this.subjectData.at(rowIndex);
    if (rowFormPrice) {
      rowFormPrice.get('price_classe')?.setValue(id);
    }
  }
  // Method to fetch data for cycles
  getDataCycles(val: Event): void {
    const target = val.target as HTMLInputElement;
    const id = parseInt(target.value);
    this.groupeService.level(id).subscribe({
      next: (data: Level[] | null) => {
        this.levels = data || [];
      },
      error: () => {
        this.configService.showErrorAlert(
          'Une erreur est survenue lors de la récupération des matières.',
        );
      },
    });
  }
  // Method to get all cycles
  getCycles(): void {
    this.cycleService.getAll().subscribe({
      next: (data: Cycle[] | null) => {
        this.cycles = data || [];
      },
      error: () => {
        this.configService.showErrorAlert(
          'Une erreur est survenue lors de la récupération des matières.',
        );
      },
    });
  }
  // Method to get all groupes
  getGroupes(): void {
    this.groupeService.getAll().subscribe({
      next: (data: Groupe[] | null) => {
        this.groupes = data || [];
      },
      error: () => {
        this.configService.showErrorAlert(
          'Une erreur est survenue lors de la récupération des matières.',
        );
      },
    });
  }

  private fetchLevels(cycleId: number): void {
    this.groupeService.level(cycleId).subscribe({
      next: (data: Level[] | null) => {
        this.levels = data || [];
      },
      error: () => {
        this.configService.showErrorAlert(
          'Une erreur est survenue lors de la récupération des cycles.',
        );
      },
    });
  }

  delete(id: number, index: number): void {
    Swal.fire({
      title: 'Etes-vous sûr de vouloir supprimer?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Oui, supprimer',
      cancelButtonText: 'Annuler',
    }).then((result) => {
      if (result.isConfirmed) {
        this.classeService.delete(id).subscribe({
          next: (response) => {
            if (response.success) {
              const updatedClasses = [...this.classes()];
              updatedClasses.splice(index, 1); // Removes the student at index 1
              this.classes.set(updatedClasses);

              this.configService.showSuccessAlert(
                response.message || 'Action réussie.',
              );
            } else {
              this.configService.showErrorAlert(
                response.message || 'Une erreur s’est produite.',
              );
            }
          },
          error: () => {
            this.configService.showErrorAlert(
              'Une erreur est survenue lors de la suppression.',
            );
          },
        });
      }
    });
  }
}
