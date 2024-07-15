import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { SharedModule } from '../../../../share/shared.model';
import { NgxSpinnerService } from 'ngx-spinner';
import { ConfigService } from '../../../../services/config.service';
import { StudentService } from '../../services/student.service';
import { GroupeService } from '../../../settings/services/groupe.service';
import { CycleService } from '../../../settings/services/cycle.service';
import { ClasseService } from '../../services/classe.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-edit-students',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './edit-students.component.html',
  styleUrl: './edit-students.component.css'
})
export class EditStudentsComponent {

  // Properties
  form!: FormGroup;
  submitted = false;
  subjectData: any[] = [];
  cycles: any[] = [];
  classes: any[] = [];
  levels: any[] = [];
  groupes: any[] = [];
  matiers: any[] = [];
  teachers: any[] = [];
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
    private router: Router,
    private spinner: NgxSpinnerService,
    private actRoute: ActivatedRoute,
    private classeService: ClasseService
  ) { }

  ngOnInit(): void {
    this.buildForm();
    this.getDataStudent(); // Fetch data for editing student
    this.getDataMaiers(); // Fetch additional data
    this.getCycles(); // Fetch cycles data
    this.getGroupes(); // Fetch groupes data
}


  // Method to build the form
  buildForm(): void {
    // Initializing the form group
    this.form = this.fb.group({
      full_name: ['', [Validators.required, Validators.pattern("^([a-zA-ZêéèëàöÉÈÊÀÖËç\\ ]{8,45})$")]],
      phone: ['', [Validators.required, Validators.pattern("^(0{1}[5678]{1}[0-9]{8})$")]],
      price: ['', [Validators.pattern("^([0-9\.]{1,8})$")]],
      email: ['', [Validators.pattern("^[a-zA-ZêéèëàöÉÈÊÀÖË0-9\-_.]+@[a-zA-ZêéèëàöÉÈÊÀÖË0-9\-_.]+\.[a-z]{2,3}$")]],
      address: ['', [Validators.required, Validators.pattern("^([a-zA-ZêéèëàöÉÈÊÀÖËç0-9]{1}[a-zA-ZêéèëàöÉÈÊÀÖËç0-9\-\.\'\°\_\:\,\(\)\+\;\ ]{4,255})$")]],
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

  getDataStudent() {
    let id = this.actRoute.snapshot.paramMap.get('id');
    // Récupérer le nom complet de student
    this.studentService.show(id).subscribe((studentData) => {
      this.getDataLevelEdits(studentData.data['cycle_id']);// Load levels based on the selected cycle
      this.imageData = studentData.data['image'] ? this.configService.URL_FILE + `students/${studentData.data['image']}` : '';
      this.form.patchValue({
        full_name: studentData.data['full_name'],
        phone: studentData.data['phone'],
        email: studentData.data['email'],
        sexe: studentData.data['sexe'],
        address: studentData.data['address'],
        active: studentData.data['active'],
        price: studentData.data['price'],
        cycle_id: studentData.data['cycle_id'],
        level_id: studentData.data['level_id'],
      });
    });
  }

  getDataMaiers() {
    let student_id = this.actRoute.snapshot.paramMap.get('id');
    // Récupérer le nom complet de student
    this.classeService.show(student_id).subscribe((data: any) => {
      this.classes = data.data;
    });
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

    if (this.form.valid) {
      let hasEmptyFields = false; // Reset the flag

      if (this.subjectData.length > 0) {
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
      let id = this.actRoute.snapshot.paramMap.get('id');
      this.studentService.update(id, formData).subscribe((res: any) => {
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

  // Fetch levels based on the selected cycle
  getDataLevelEdits(cycleId: number) {
    this.groupeService.level(cycleId).subscribe((data: any) => {
      this.levels = data.data;
    });
  }

  getDataCycles(val: any) {
    const id = val.target.value;
    this.groupeService.level(id).subscribe((data: any) => {
      this.levels = data.data;
      this.form.get('level_id')?.setValue(''); // Clear the teacher_id field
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

  delete(id: any, i: any) {
    Swal.fire({
      title: 'Etes-vous sûr de vouloir supprimer?',
      icon: 'error',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Oui',
      cancelButtonText: 'Non'
    }).then((result) => {
      if (result.isConfirmed) {
        this.classeService.delete(id).subscribe((data: any) => {
          if (data == 500) {
            this.configService.showErrorAlert('Erreur Les données ne sont pas supprimé');
          }
          if (data == 600) {
            this.configService.showErrorAlert('Les données déjà liées avec d\'autres');
          }
          if (data == 404) {
            this.configService.showErrorAlert('les données pas trouvé.');
          }
          if (data == 200) {
            // Remove the deleted row from the DataTable
            this.classes.splice(i, 1);
            this.configService.showSuccessAlert('La suppression avec enregistrement effectuée.');
          }
        });
      }
    })
  }
}