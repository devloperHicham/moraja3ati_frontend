import { Component, OnInit } from '@angular/core';
import {
  AbstractControl,
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { SharedModule } from '../../../../share/shared.model';
import { NgxSpinnerService } from 'ngx-spinner';
import { ConfigService } from '../../../../services/config.service';
import { ClasseService } from '../../services/classe.service';
import { PayStudentService } from '../../services/pay-student.service';
import { Classe } from '../../models/classe';
import { ApiResponse } from '../../../../model/api-response';

@Component({
  selector: 'app-add-paiement-students',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './add-paiement-students.component.html',
  styleUrl: './add-paiement-students.component.css',
})
export class AddPaiementStudentsComponent implements OnInit {
  form!: FormGroup;
  submitted = false;
  classes: Classe[] = [];
  sumMatiers = 0;

  constructor(
    private fb: FormBuilder,
    private classeService: ClasseService,
    private configService: ConfigService,
    private payStudentService: PayStudentService,
    private actRoute: ActivatedRoute,
    private router: Router,
    private spinner: NgxSpinnerService,
  ) {}

  ngOnInit(): void {
    const id = +this.actRoute.snapshot.paramMap.get('id')!;
    this.getDataMatieres(); //this for display data
    this.form = this.fb.group({
      date: new FormControl(this.configService.getTodayDate(), [
        Validators.required,
      ]),
      student_id: new FormControl(id, [Validators.required]),
      classe_id: this.fb.array([], Validators.required), // Initialize as FormArray // Initialize as FormArray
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
    this.payStudentService.create(this.form.value).subscribe({
      next: (res: ApiResponse<void>) => {
        this.spinner.hide();
        if (res.success) {
          this.configService.showSuccessAlert(res.message || 'Action réussie.');
          this.router.navigateByUrl(`paiement-students/${id}`);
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

  getDataMatieres(): void {
    this.sumMatiers = 0;
    const id = +this.actRoute.snapshot.paramMap.get('id')!;
    this.classeService.showByStudentID(id).subscribe({
      next: (data: Classe[]) => {
        this.classes = data;
        // Accumulate the price of each matiere
        this.classes.forEach((classe: Classe) => {
          this.sumMatiers += Number(classe.price) || 0;
        });
      },
      error: () => {
        this.configService.showErrorAlert(
          'Une erreur est survenue lors de la récupération des donnes.',
        );
      },
    });
  }

  getMatieres(): void {
    this.sumMatiers = 0;
    const id = +this.actRoute.snapshot.paramMap.get('id')!;
    this.classeService.showByStudentID(id).subscribe({
      next: (data: Classe[]) => {
        this.classes = data;
      },
      error: () => {
        this.configService.showErrorAlert(
          'Une erreur est survenue lors de la récupération des matières.',
        );
      },
    });
  }

  getDataDates(event: Event): void {
    const id = event.target as HTMLInputElement;
    this.form.get('date')?.setValue(id);
  }

  // Method to get today's date
  getTodayDate(): string {
    return this.configService.getTodayDate();
  }

  // In your component class
  onCheckboxChange(event: Event): void {
    const input = event.target as HTMLInputElement; // Ensure proper type casting
    const isChecked = input.checked;
    const matiereId = input.value;
    const matiereIdArray = this.form.get('classe_id') as FormArray;

    if (isChecked) {
      // Add matiere ID to the form array
      matiereIdArray.push(this.fb.control(matiereId));
    } else {
      // Remove matiere ID from the form array
      const index = matiereIdArray.controls.findIndex(
        (control: AbstractControl) => control.value === matiereId,
      );
      if (index !== -1) {
        matiereIdArray.removeAt(index);
      }
    }
  }
}
