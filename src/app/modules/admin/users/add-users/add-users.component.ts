import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { SharedModule } from '../../../../share/shared.model';
import { NgxSpinnerService } from 'ngx-spinner';
import { ConfigService } from '../../../../services/config.service';
import { UserService } from '../../services/user.service';
import { SchoolService } from '../../../settings/services/school.service';

@Component({
  selector: 'app-add-users',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './add-users.component.html',
  styleUrl: './add-users.component.css'
})
export class AddUsersComponent {
  form!: FormGroup;
  submitted = false;
  schools: any = [];

  constructor(private fb: FormBuilder, private userService : UserService, private schoolService: SchoolService, private configService: ConfigService, private actRoute: ActivatedRoute, private router: Router, private spinner: NgxSpinnerService) { }

  ngOnInit(): void {
    this.getSchools(); //this for display data
    this.form = this.fb.group({
      name: new FormControl('', [Validators.required, Validators.pattern("^([a-zA-ZêéèëàöÉÈÊÀÖËç\ ]{8,45})$")]),
      email: ['', [Validators.pattern("^[a-zA-ZêéèëàöÉÈÊÀÖË0-9\-_.]+@[a-zA-ZêéèëàöÉÈÊÀÖË0-9\-_.]+\.[a-z]{2,3}$")]],
      school_id: ['', [Validators.required]],
      role_id: ['', [Validators.required]],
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
      return this.userService.create(this.form.value).subscribe((res: any) => {
        if (res == 500) {
          this.configService.showErrorAlert('Erreur Les données ne sont pas enregistrées');
        }
        if (res == 404) {
          this.configService.showErrorAlert('Error verifier type de la saise ou Déja exist');
        }
        if (res == 200) {
          this.configService.showSuccessAlert('Enregistrement effectuée.');
          //this route for go back to index after insert data
          this.router.navigateByUrl('users');
        }
      })
    }
  }

  getDataSchool(val: any) {
    this.form.get('school_id')?.setValue(val.target.value);
  }

  getDataRole(val: any) {
    this.form.get('role_id')?.setValue(val.target.value);
  }

  getSchools() {
    this.schoolService.getAll().subscribe((data: any) => {
      this.schools = data.data;
    });
  }
}
