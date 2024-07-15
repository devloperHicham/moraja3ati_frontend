import { Component } from '@angular/core';
import { SharedModule } from '../../../../share/shared.model';
import DataTable from 'datatables.net-dt';
import { ConfigService } from '../../../../services/config.service';
import { AffectStudentService } from '../../services/affect-student.service';
import { ActivatedRoute, Router } from '@angular/router';
import { AbstractControl, FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { GroupeService } from '../../../settings/services/groupe.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { DataService } from '../../../../services/data.service';
import { AbsStudentService } from '../../services/abs-student.service';

@Component({
  selector: 'app-edit-abs-student',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './edit-abs-student.component.html',
  styleUrl: './edit-abs-student.component.css'
})
export class EditAbsStudentComponent {
  form!: FormGroup;
  submitted = false;
  students: any = [];
  groupes: any = [];
  dtOptions: any = {};
  groupId!: number;
  date!: string;
  isAllSelected: boolean = false;

  constructor(private fb: FormBuilder, private absStudentService:AbsStudentService, private dataService: DataService, private groupeService: GroupeService, private affectStudentService: AffectStudentService, private actRoute: ActivatedRoute, private configService: ConfigService, private router: Router, private spinner: NgxSpinnerService) { }

  ngOnInit(): void {
    this.groupId = this.dataService.getGroupeId();
    this.date = this.dataService.getDate();
    this.initializeForm();
    this.getdata();
  }
  //@return response()
  initializeForm(): void {
    let id = this.actRoute.snapshot.paramMap.get('id');
    this.form = this.fb.group({
      groupe_id: [this.groupId],
      student_id: this.fb.array([], [Validators.required]), // Initialize as FormArray // Initialize as FormArray 
      date: [this.date],
    });
  }
  //@return response()
  get f() {
    return this.form.controls;
  }
  getdata() {
    let id = this.actRoute.snapshot.paramMap.get('id');
    this.affectStudentService.show(id).subscribe((data: any) => {
      this.students = data.data;
      if (this.students && this.students.length > 0) { // Check if data exists
        setTimeout(() => {
          new DataTable('#datatables', {
            pagingType: 'full_numbers',
            pageLength: 15,
            processing: true,
            lengthMenu: [15, 30, 45],
            order: [[1, "desc"]]
          });
        }, 1)
      }
    });
  }

  //set data to insert in database
  submit() {
    this.submitted = true;
    if (!this.form.valid) {
      return false;
    } else {
      console.log(this.form.value);
      let id = this.actRoute.snapshot.paramMap.get('id');
      //this.spinner.show();/** spinner starts on init */
      return this.absStudentService.create(this.form.value).subscribe((res: any) => {
        if (res == 500) {
          this.configService.showErrorAlert('Erreur Les données ne sont pas enregistrées');
        }
        if (res == 404) {
          this.configService.showErrorAlert('Error verifier type de la saise ou Déja exist');
        }
        if (res == 200) {
          this.configService.showSuccessAlert('Enregistrement effectuée');
          //this route for go back to index after insert data
          this.router.navigateByUrl('/abs-students');
        }
      })
    }
  }
  // In your component class
  onCheckboxChange(event: any) {
    const isChecked = event.target.checked;
    const studentId = event.target.value;
    const studentIdArray = this.form.get('student_id') as FormArray;

    if (isChecked) {
      // Add student ID to the form array
      studentIdArray.push(this.fb.control(studentId));
    } else {
      // Remove student ID from the form array
      const index = studentIdArray.controls.findIndex((control: AbstractControl) => control.value === studentId);
      if (index !== -1) {
        studentIdArray.removeAt(index);
      }
    }
  }
  selectAll(event: any) {
    const isChecked = event.target.checked;
    const studentIdArray = this.form.get('student_id') as FormArray;
    this.isAllSelected = isChecked;

    if (isChecked) {
      // Get currently selected student IDs
      const selectedIds = studentIdArray.value.map((id: any) => id.toString());

      // Add all student IDs that are not already selected
      this.students.forEach((student: any) => {
        const id = student.student_id.toString();
        if (!selectedIds.includes(id)) {
          studentIdArray.push(this.fb.control(id));
        }
      });
    } else {
      // Clear the form array
      while (studentIdArray.length !== 0) {
        studentIdArray.removeAt(0);
      }
    }
  }
}
