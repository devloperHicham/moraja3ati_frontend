import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { SharedModule } from '../../../../share/shared.model';
import { NgxSpinnerService } from 'ngx-spinner';
import { ConfigService } from '../../../../services/config.service';
import { UserService } from '../../services/user.service';
import { SchoolService } from '../../../settings/services/school.service';

@Component({
  selector: 'app-edit-users',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './edit-users.component.html',
  styleUrl: './edit-users.component.css'
})
export class EditUsersComponent {
  form!: FormGroup;
  submitted = false;
  schools: any = [];

  constructor(private fb: FormBuilder, private userService : UserService, private schoolService: SchoolService, private configService: ConfigService, private actRoute: ActivatedRoute, private router: Router, private spinner: NgxSpinnerService) { }

  ngOnInit(): void {
    this.getSchools(); //this for display data
    this.getData(); //this for display data
    this.form = this.fb.group({
      name: new FormControl('', [Validators.required, Validators.pattern("^([a-zA-ZêéèëàöÉÈÊÀÖËç\ ]{8,45})$")]),
      email: ['', [Validators.pattern("^[a-zA-ZêéèëàöÉÈÊÀÖË0-9\-_.]+@[a-zA-ZêéèëàöÉÈÊÀÖË0-9\-_.]+\.[a-z]{2,3}$")]],
      school_id: ['', [Validators.required]],
      role_id: ['', [Validators.required]],
      active: ['', [Validators.required]],
    });
  }
  //@return response()
  get f() {
    return this.form.controls;
  }

  getData() {
    let id = this.actRoute.snapshot.paramMap.get('id');
    this.userService.show(id).subscribe((data) => {
      this.form.setValue({
        name: data.data['name'],
        email: data.data['email'],
        school_id: data.data['school_id'],
        role_id: data.data['role_id'],
        active: data.data['active']
      });
      this.getDataSchoolEdits(data.data['school_id']);// Load levels based on the selected cycle
    });
  }

  //set data to insert in database
  submit() {
    this.submitted = true;
    if (!this.form.valid) {
      return false;
    } else {
      let id = this.actRoute.snapshot.paramMap.get('id');
      this.spinner.show();/** spinner starts on init */
      return this.userService.update(id, this.form.value).subscribe((res: any) => {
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
  // Fetch levels based on the selected cycle
  getDataSchoolEdits(id: number) {
    this.schoolService.show(id).subscribe((data: any) => {
      this.schools = Array.isArray(data.data) ? data.data : [data.data];
    });
  }

  getDataSchool(val: any) {
    this.form.get('school_id')?.setValue(val.target.value);
  }

  getDataRole(val: any) {
    this.form.get('role_id')?.setValue(val.target.value);
  }

  getDataActive(val: any) {
    this.form.get('active')?.setValue(val.target.value);
  }

  getSchools() {
    this.schoolService.getAll().subscribe((data: any) => {
      this.schools = data.data;
      this.form.get('school_id')?.setValue(''); // Clear the teacher_id field
    });
  }
}
