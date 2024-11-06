import { Component } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { SharedModule } from '../../../../share/shared.model';
import { NgxSpinnerService } from 'ngx-spinner';
import { ConfigService } from '../../../../services/config.service';
import { ClasseService } from '../../services/classe.service';
import { PayStudentService } from '../../services/pay-student.service';

@Component({
  selector: 'app-add-paiement-students',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './add-paiement-students.component.html',
  styleUrl: './add-paiement-students.component.css'
})
export class AddPaiementStudentsComponent {
  form!: FormGroup;
  submitted = false;
  matiers: any[] = [];
  sumMatiers: number = 0;

  constructor(private fb: FormBuilder, private classeService: ClasseService, private configService: ConfigService, private payStudentService: PayStudentService, private actRoute: ActivatedRoute, private router: Router, private spinner: NgxSpinnerService) { }

  ngOnInit(): void {
    let id = this.actRoute.snapshot.paramMap.get('id');
    this.getDataMaiers(); //this for display data
    this.form = this.fb.group({
      date: new FormControl(this.configService.getTodayDate(), [Validators.required]),
      student_id: new FormControl(id, [Validators.required]),
      classe_id: this.fb.array([], Validators.required) // Initialize as FormArray // Initialize as FormArray 
    });
  }
  //@return response()
  get f() {
    return this.form.controls;
  }
  //set data to insert in database
  submit() {
    this.submitted = true;
    if (!this.form.valid) {
      return false;
    } else {
      let student_id = this.actRoute.snapshot.paramMap.get('id');
      this.spinner.show();/** spinner starts on init */
      return this.payStudentService.create(this.form.value).subscribe((res: any) => {
        if (res == 500) {
          this.configService.showErrorAlert('Erreur Les données ne sont pas enregistrées');
        }
        if (res == 404) {
          this.configService.showErrorAlert('Error verifier type de la saise ou Déja exist');
        }
        if (res == 200) {
          this.configService.showSuccessAlert('Enregistrement effectuée.');
          //this route for go back to index after insert data
          this.router.navigateByUrl(`paiement-students/${student_id}`);
        }
      })
    }
  }

  getDataMaiers() {
    this.sumMatiers = 0;
    let student_id = this.actRoute.snapshot.paramMap.get('id');
    // Récupérer le nom complet de student
    this.classeService.show(student_id).subscribe((data: any) => {
      this.matiers = data.data;
      // Accumulate the price of each matier
      this.matiers.forEach((matier: any) => {
        this.sumMatiers += Number(matier.price) || 0;
      });
    });
  }

  getDataDates(val: any): void {
    const id = val.target.value;
    //date.get('date')?.setValue(id);
  }

  // Method to get today's date
  getTodayDate(): string {
    return this.configService.getTodayDate();
  }

  // In your component class
  onCheckboxChange(event: any) {
    const isChecked = event.target.checked;
    const matiereId = event.target.value;
    const matiereIdArray = this.form.get('classe_id') as FormArray;

    if (isChecked) {
      // Add matiere ID to the form array
      matiereIdArray.push(this.fb.control(matiereId));
    } else {
      // Remove matiere ID from the form array
      const index = matiereIdArray.controls.findIndex((control: AbstractControl) => control.value === matiereId);
      if (index !== -1) {
        matiereIdArray.removeAt(index);
      }
    }
  }
}
