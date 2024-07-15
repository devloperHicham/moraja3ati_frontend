import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { SchoolService } from '../../services/school.service';
import { SharedModule } from '../../../../share/shared.model';
import { NgxSpinnerService } from 'ngx-spinner';
import { ConfigService } from '../../../../services/config.service';

@Component({
  selector: 'app-add-schools',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './add-schools.component.html',
  styleUrl: './add-schools.component.css'
})
export class AddSchoolsComponent {
  form!: FormGroup;
  submitted = false;

  constructor(private fb: FormBuilder, private configService: ConfigService, private schoolService: SchoolService, private router: Router, private spinner: NgxSpinnerService) { }

  ngOnInit(): void {
    this.form = this.fb.group({
      name: new FormControl('', [Validators.required, Validators.pattern("^([a-zA-ZêéèëàöÉÈÊÀÖËç0-9\\ ]{4,45})$")]),
      abr_name: new FormControl('', [Validators.required, Validators.pattern("^([a-zA-ZêéèëàöÉÈÊÀÖËç\\ ]{2,4})$")]),
      phone: new FormControl('', [Validators.required, Validators.pattern("^(0{1}[5678]{1}[0-9]{8})$")]),
      email: new FormControl('', [Validators.required, Validators.pattern("^[a-zA-ZêéèëàöÉÈÊÀÖË0-9\-_.]+@[a-zA-ZêéèëàöÉÈÊÀÖË0-9\-_.]+\.[a-z]{2,3}$")]),
      address: new FormControl('', [Validators.required, Validators.pattern("^([a-zA-ZêéèëàöÉÈÊÀÖËç0-9]{1}[a-zA-ZêéèëàöÉÈÊÀÖËç0-9\-\.\'\°\_\:\,\(\)\+\;\ ]{4,255})$")]),
      system: new FormControl('', [Validators.required]),
      website: new FormControl('', [Validators.pattern("^[wW]+\\.[a-zA-ZêéèëàöÉÈÊÀÖË0-9\-_]+\\.[a-zA-Z]{2,3}$")])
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
      return this.schoolService.create(this.form.value).subscribe((res: any) => {
        if (res == 500) {
          this.configService.showErrorAlert('Erreur Les données ne sont pas enregistrées');
        }
        if (res == 404) {
          this.configService.showErrorAlert('Error verifier type de la saise ou Déja exist');
        }
        if (res == 200) {
          this.configService.showSuccessAlert('Enregistrement effectuée.');
          //this route for go back to index after insert data
          this.router.navigateByUrl('schools');
        }
      })
    }
  }
  system(val: any) {
    this.form.get('system')?.setValue(val.target.value);
  }
}
