import { Component } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { SharedModule } from '../../../../share/shared.model';
import { NgxSpinnerService } from 'ngx-spinner';
import { ConfigService } from '../../../../services/config.service';
import { ClasseService } from '../../services/classe.service';
import { PayStudentService } from '../../services/pay-student.service';

@Component({
  selector: 'app-edit-paiement-students',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './edit-paiement-students.component.html',
  styleUrl: './edit-paiement-students.component.css'
})
export class EditPaiementStudentsComponent {
  form!: FormGroup;
  submitted = false;
  priceTotal: number = 0;
  priceGet: number = 0;
  priceReste: number = 0;
  student_id: number = 0;

  constructor(private fb: FormBuilder, private classeService: ClasseService, private configService: ConfigService, private payStudentService: PayStudentService, private actRoute: ActivatedRoute, private router: Router, private spinner: NgxSpinnerService) { }

  ngOnInit(): void {
    this.EditPaiement();
    let id = this.actRoute.snapshot.paramMap.get('id');
    this.form = this.fb.group({
      date: new FormControl(this.configService.getTodayDate(), [Validators.required]),
      price_get: ['', [Validators.required, Validators.pattern("^([0-9]{1,4})$")]],
      payment_id: new FormControl(id, [Validators.required]),
      obs: ['', [Validators.pattern("^([a-zA-ZêéèëàöÉÈÊÀÖËç0-9]{1}[a-zA-ZêéèëàöÉÈÊÀÖËç0-9\-\.\'\°\_\:\,\(\)\+\;\ ]{2,255})$")]]
    });
  }
  //@return response()
  get d() {
    return this.form.controls;
  }

  submit() {
    this.submitted = true;
    if (!this.form.valid) {
      return false;
    } else {
      let payment_id = this.actRoute.snapshot.paramMap.get('id');
      this.spinner.show();/** spinner starts on init */
      return this.payStudentService.update(payment_id, this.form.value).subscribe((res: any) => {
        if (res == 500) {
          this.configService.showErrorAlert('Erreur : Les données ne sont pas enregistrées');
        }
        if (res == 404) {
          this.configService.showErrorAlert('Error : verifier type de la saise ou Déja exist');
        }
        if (res == 700) {
          this.configService.showErrorAlert('Erreur : Veuillez vérifier que le montant saisi est supérieur au montant restant.');
        }
        if (res == 200) {
          //this route for go back to index after insert data
          this.router.navigateByUrl(`paiement-students/${this.student_id}`);
        }
      })
    }
  }

  getDataDates(val: any): void {
    const id = val.target.value;
    //date.get('date')?.setValue(id);
  }

  // Method to get today's date
  getTodayDate(): string {
    return this.configService.getTodayDate();
  }

  EditPaiement() {
    let id = this.actRoute.snapshot.paramMap.get('id');
    this.payStudentService.showPaiement(id).subscribe((data) => {
      this.priceTotal = data.data['price_total'];
      this.priceGet = data.data['price_get'];
      this.priceReste = data.data['price_reste'];
      this.student_id = data.data['student_id'];
    });
  }
}
