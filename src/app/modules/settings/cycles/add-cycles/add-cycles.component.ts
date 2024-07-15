import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CycleService } from '../../services/cycle.service';
import { SharedModule } from '../../../../share/shared.model';
import { NgxSpinnerService } from 'ngx-spinner';
import { ConfigService } from '../../../../services/config.service';

@Component({
  selector: 'app-add-cycles',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './add-cycles.component.html',
  styleUrl: './add-cycles.component.css'
})
export class AddCyclesComponent {
  form!: FormGroup;
  submitted = false;

  constructor(private fb: FormBuilder, private configService: ConfigService, private cycleService: CycleService, private router: Router, private spinner: NgxSpinnerService) { }

  ngOnInit(): void {
    this.form = this.fb.group({
      name: new FormControl('', [Validators.required, Validators.pattern("^([a-zA-ZêéèëàöÉÈÊÀÖËç\\ ]{4,45})$")])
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
      this.spinner.show();/** spinner starts on init */
      return this.cycleService.create(this.form.value).subscribe((res: any) => {
        if (res == 500) {
          this.configService.showErrorAlert('Erreur Les données ne sont pas enregistrées');
        }
        if (res == 404) {
          this.configService.showErrorAlert('Error verifier type de la saise ou Déja exist');
        }
        if (res == 200) {
          this.configService.showSuccessAlert('Enregistrement effectuée');
          //this route for go back to index after insert data
          this.router.navigateByUrl('cycles');
        }
      })
    }
  }
}
