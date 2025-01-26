import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { SharedModule } from '../../../../share/shared.model';
import { NgxSpinnerService } from 'ngx-spinner';
import { ConfigService } from '../../../../services/config.service';
import { PayStudentService } from '../../services/pay-student.service';
import { ApiResponse } from '../../../../model/api-response';
import { PayStudent } from '../../models/pay-student';

@Component({
  selector: 'app-edit-paiement-students',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './edit-paiement-students.component.html',
  styleUrl: './edit-paiement-students.component.css',
})
export class EditPaiementStudentsComponent implements OnInit {
  form!: FormGroup;
  submitted = false;
  priceTotal: number | 0 = 0;
  priceGet: number | 0 = 0;
  priceReste: number | 0 = 0;
  student_id: number | 0 = 0;

  constructor(
    private fb: FormBuilder,
    private configService: ConfigService,
    private payStudentService: PayStudentService,
    private actRoute: ActivatedRoute,
    private router: Router,
    private spinner: NgxSpinnerService,
  ) {}

  ngOnInit(): void {
    this.getData();
    const id = +this.actRoute.snapshot.paramMap.get('id')!;
    this.form = this.fb.group({
      date: new FormControl(this.configService.getTodayDate(), [
        Validators.required,
      ]),
      price_get: [
        '',
        [Validators.required, Validators.pattern('^([0-9]{1,4})$')],
      ],
      payment_id: new FormControl(id, [Validators.required]),
      obs: [
        '',
        [
          Validators.pattern(
            '^([a-zA-ZêéèëàöÉÈÊÀÖËç0-9]{1}[a-zA-ZêéèëàöÉÈÊÀÖËç0-9 ]{2,255})$',
          ),
        ],
      ],
    });
  }

  //@return response()
  get d() {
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

    if (parseFloat(this.form.value.price_get) > this.priceReste) {
      this.configService.showErrorAlert(
        `Le montant saisi est supérieur au reste à payer . Veuillez le corriger.`,
      );
      return;
    }

    this.spinner.show(); /** spinner starts on init */
    const id = +this.actRoute.snapshot.paramMap.get('id')!;
    this.payStudentService.update(id, this.form.value).subscribe({
      next: (res: ApiResponse<void>) => {
        this.spinner.hide();
        if (res.success) {
          this.configService.showSuccessAlert(res.message || 'Action réussie.');
          this.router.navigateByUrl(`paiement-students/${this.student_id}`);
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

  getDataDates(event: Event): void {
    const id = event.target as HTMLInputElement;
    this.form.get('date')?.setValue(id);
  }

  // Method to get today's date
  getTodayDate(): string {
    return this.configService.getTodayDate();
  }

  getData() {
    const id = +this.actRoute.snapshot.paramMap.get('id')!;
    this.payStudentService.showPaiement(id).subscribe({
      next: (data: PayStudent | null) => {
        if (!data) {
          return;
        }
        this.priceTotal = data.price_total;
        this.priceGet = data.price_get;
        this.priceReste = data.price_reste;
        this.student_id = data.student_id;
      },
      error: () => {
        this.configService.showErrorAlert(
          'Erreur lors de la récupération des données.',
        );
      },
    });
  }
}
