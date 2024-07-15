import { Component } from '@angular/core';
import { SharedModule } from '../../../../share/shared.model';
import DataTable from 'datatables.net-dt';
import { ConfigService } from '../../../../services/config.service';
import { ActivatedRoute, Router } from '@angular/router';
import { AbstractControl, FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { GroupeService } from '../../../settings/services/groupe.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { DataService } from '../../../../services/data.service';
import { AbsTeacherService } from '../../services/abs-teacher.service';

@Component({
  selector: 'app-index-abs-teachers',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './index-abs-teachers.component.html',
  styleUrl: './index-abs-teachers.component.css'
})
export class IndexAbsTeachersComponent {
  form!: FormGroup;
  submitted = false;
  groupes: any[] = [];
  dtOptions: any = {};
  date!: string;
  isAllSelected: boolean = false;

  constructor(private fb: FormBuilder, private absTeacherService: AbsTeacherService, private groupeService: GroupeService, private actRoute: ActivatedRoute, private configService: ConfigService, private router: Router, private spinner: NgxSpinnerService) { }

  ngOnInit(): void {
    this.getdata();
    this.form = this.fb.group({
      groupe_id: this.fb.array([], [Validators.required]), // Initialize as FormArray // Initialize as FormArray 
      date: ['', [Validators.required]]
    });
  }
  //@return response()
  get f() {
    return this.form.controls;
  }
  getdata() {
    this.absTeacherService.getAll().subscribe((data: any) => {
      this.groupes = data.data;
      if (this.groupes && this.groupes.length > 0) { // Check if data exists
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
      this.spinner.show();
      //this.spinner.show();/** spinner starts on init */
      return this.absTeacherService.create(this.form.value).subscribe((res: any) => {
        if (res == 500) {
          this.configService.showErrorAlert('Erreur Les données ne sont pas enregistrées');
        }
        if (res == 404) {
          this.configService.showErrorAlert('Error verifier type de la saise ou Déja exist');
        }
        if (res == 200) {
          this.configService.showSuccessAlert('Enregistrement effectuée');
          //this route for go back to index after insert data
          this.router.navigateByUrl('/add-abs-teachers');
        }
      })
    }
  }

  // In your component class
  onCheckboxChange(event: any) {
    const isChecked = event.target.checked;
    const groupeId = event.target.value;
    const groupeIdArray = this.form.get('groupe_id') as FormArray;

    if (isChecked) {
      // Add groupe ID to the form array
      groupeIdArray.push(this.fb.control(groupeId));
    } else {
      // Remove groupe ID from the form array
      const index = groupeIdArray.controls.findIndex((control: AbstractControl) => control.value === groupeId);
      if (index !== -1) {
        groupeIdArray.removeAt(index);
      }
    }
  }

  selectAll(event: any) {
    const isChecked = event.target.checked;
    const groupeIdArray = this.form.get('groupe_id') as FormArray;
    this.isAllSelected = isChecked;

    if (isChecked) {
      // Get currently selected groupe IDs
      const selectedIds = groupeIdArray.value.map((id: any) => id.toString());

      // Add all groupe IDs that are not already selected
      this.groupes.forEach((groupe: any) => {
        const id = groupe.id.toString();
        if (!selectedIds.includes(id)) {
          groupeIdArray.push(this.fb.control(id));
        }
      });
    } else {
      // Clear the form array
      while (groupeIdArray.length !== 0) {
        groupeIdArray.removeAt(0);
      }
    }
  }
}
