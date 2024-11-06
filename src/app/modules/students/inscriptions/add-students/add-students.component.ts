// Import statements for Angular modules and services
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SharedModule } from '../../../../share/shared.model';
import { ConfigService } from '../../../../services/config.service';
import { StudentService } from '../../services/student.service';
import { GroupeService } from '../../../settings/services/groupe.service';
import { CycleService } from '../../../settings/services/cycle.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { Router } from '@angular/router';

// Component decorator
@Component({
  selector: 'app-add-students',
  standalone: true,
  imports: [SharedModule], // Importing SharedModule
  templateUrl: './add-students.component.html',
  styleUrl: './add-students.component.css'
})

// Component class
export class AddStudentsComponent {
  // Properties
  form!: FormGroup;
  submitted = false;
  subjectData: any[] = [];
  cycles: any[] = [];
  levels: any[] = [];
  groupes: any[] = [];
  matiers: any[] = [];
  teachers: any[] = [];
  selectedImage: File | null = null;

  // Constructor with dependency injection
  constructor(
    private fb: FormBuilder,
    private cycleService: CycleService,
    private groupeService: GroupeService,
    private configService: ConfigService,
    private studentService: StudentService,
    private router: Router,
    private spinner: NgxSpinnerService
  ) { }

  // Lifecycle hook: ngOnInit
  ngOnInit(): void {
    this.buildForm();
    this.getCycles();
    this.getGroupes();
  }

  // Method to build the form
  buildForm(): void {
    // Initializing the form group
    this.form = this.fb.group({
      full_name: ['', [Validators.required, Validators.pattern("^([a-zA-ZêéèëàöÉÈÊÀÖËç\\ ]{8,45})$")]],
      phone: ['', [Validators.required, Validators.pattern("^(0{1}[5678]{1}[0-9]{8})$")]],
      price: [0, [Validators.pattern("^([0-9]{1,8})$")]],
      email: ['', [Validators.pattern("^[a-zA-ZêéèëàöÉÈÊÀÖË0-9\-_.]+@[a-zA-ZêéèëàöÉÈÊÀÖË0-9\-_.]+\.[a-z]{2,3}$")]],
      address: ['', [Validators.required, Validators.pattern("^([a-zA-ZêéèëàöÉÈÊÀÖËç0-9]{1}[a-zA-ZêéèëàöÉÈÊÀÖËç0-9\-\.\'\°\_\:\,\(\)\+\;\ ]{3,255})$")]],
      sexe: ['', [Validators.required]],
      active: [1, [Validators.required]],
      cycle_id: ['', [Validators.required]],
      level_id: ['', [Validators.required]],
      image: [''],
      matiere_id: this.fb.array([]),
      teacher_id: this.fb.array([]),
      groupe_id: this.fb.array([]),
      price_classe: this.fb.array([]),
      date: this.fb.array([])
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
      date: ['', Validators.required]
    });
    this.subjectData.push(newRow);
  }

  // Method to remove a row from subject data
  removeRow(index: number): void {
    this.subjectData.splice(index, 1);
  }

  // Method to submit the form
  submit(): void {
    this.submitted = true;

    if (this.form.valid && this.subjectData.length > 0) {
      let hasEmptyFields = false; // Reset the flag

      // Check each row for empty fields
      this.subjectData.forEach((row: any) => {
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
        this.configService.showErrorAlert('Veuillez remplir tous les champs des matières.');
        return; // Stop the form submission
      }

      // If no empty fields, proceed with form submission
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
      this.subjectData.forEach((dataId: any) => {
        formData.append(`groupe_id[]`, dataId.value.groupe_id);
        formData.append(`matiere_id[]`, dataId.value.matiere_id);
        formData.append(`teacher_id[]`, dataId.value.teacher_id);
        formData.append(`date[]`, dataId.value.date);
        formData.append('price_classe[]', dataId.value.price_classe);
      });

      // Submitting form data to the service
      this.studentService.create(formData).subscribe((res: any) => {
        if (res == 500) {
          this.configService.showErrorAlert('Erreur Les données ne sont pas enregistrées');
        }
        if (res == 404) {
          this.configService.showErrorAlert('Error verifier type de la saise ou Déja exist');
        }
        if (res == 200) {
          this.configService.showSuccessAlert('Enregistrement effectuée');
          this.router.navigateByUrl('students');
        }
      });
    } else {
      this.configService.showErrorAlert('Sil vous plaît, choisissez des matières pour cet étudiant avant l\'enregistrement.');
      return; // Stop the form submission
    }
  }

  // Method to handle file change event
  onFileChange(event: any): void {
    if (event.target.files && event.target.files.length > 0) {
      const file = event.target.files[0];
      this.selectedImage = file;
    }
  }

  getDataGroupes(val: any, rowIndex: number): void {
    const id = val.target.value;
    // Fetch data for the selected groupe including price and date
    this.groupeService.show(id).subscribe((data: any) => {
      const matiere = {
        id: data.data['matiere_id'],
        name: data.data['matiere_name']
      };
      const teacher = {
        id: data.data['teacher_id'],
        full_name: data.data['teacher_name']
      };
      // Assuming you have matiers and teachers as 2D arrays
      this.matiers[rowIndex] = [matiere]; // Assuming matiers is an array of arrays
      this.teachers[rowIndex] = [teacher]; // Assuming teachers is an array of arrays

      // Update the form group for the specified row index
      const rowFormGroup = this.subjectData.at(rowIndex);
      rowFormGroup.get('groupe_id')?.setValue(id);
      rowFormGroup.get('matiere_id')?.setValue(data.data['matiere_id']);
      rowFormGroup.get('teacher_id')?.setValue(data.data['teacher_id']);
      rowFormGroup.get('date')?.setValue(this.configService.getTodayDate());
    });
  }
  getDataDates(val: any, rowIndex: number): void {
    const id = val.target.value;
    // Update the form group for the specified row index
    const rowFormDate = this.subjectData.at(rowIndex);
    rowFormDate.get('date')?.setValue(id);
  }

  getDataPrices(val: any, rowIndex: number): void {
    const id = val.target.value;
    // Update the form price_classe for the specified row index
    const rowFormPrice = this.subjectData.at(rowIndex);
    rowFormPrice.get('price_classe')?.setValue(id);
  }
  // Method to fetch data for cycles
  getDataCycles(val: any): void {
    const id = val.target.value;
    this.groupeService.level(id).subscribe((data: any) => {
      this.levels = data.data;
    });
  }

  // Method to get all cycles
  getCycles(): void {
    this.cycleService.getAll().subscribe((data: any) => {
      this.cycles = data.data;
    });
  }

  // Method to get all groupes
  getGroupes(): void {
    this.groupeService.getAll().subscribe((data: any) => {
      this.groupes = data.data;
    });
  }
}
