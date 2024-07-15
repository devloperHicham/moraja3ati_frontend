import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { SharedModule } from '../../../../share/shared.model';
import { NgxSpinnerService } from 'ngx-spinner';
import { CycleService } from '../../services/cycle.service';
import { ConfigService } from '../../../../services/config.service';
import { MatiereService } from '../../services/matiere.service';
import { GroupeService } from '../../services/groupe.service';
import { TeacherService } from '../../../teachers/services/teacher.service';
import { LevelService } from '../../services/level.service';

@Component({
  selector: 'app-add-groupes',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './add-groupes.component.html',
  styleUrl: './add-groupes.component.css'
})
export class AddGroupesComponent {
  form!: FormGroup;
  submitted = false;
  cycles: any = [];
  matiers: any = [];
  levels: any = [];
  teachers: any = [];

  constructor(private fb: FormBuilder, private teacherService : TeacherService, private levelSevice: LevelService, private configService: ConfigService, private matiereService: MatiereService, private cycleService: CycleService, private groupeService: GroupeService, private actRoute: ActivatedRoute, private router: Router, private spinner: NgxSpinnerService) { }

  ngOnInit(): void {
    this.getCycles(); //this for display data
    this.getMatiers(); //this for display data
    this.form = this.fb.group({
      name: new FormControl('', [Validators.required, Validators.pattern("^([a-zA-ZêéèëàöÉÈÊÀÖËç0-9\ ]{4,45})$")]),
      price: ['', [Validators.required, Validators.pattern("^([1-9]{1}[0-9]{1,3})$")]],
      nbr_seance: ['', [Validators.required, Validators.pattern("^([1-9]{1}[0-9]{0,1})$")]],
      cycle_id: ['', [Validators.required]],
      level_id: ['', [Validators.required]],
      matiere_id: ['', [Validators.required]],
      teacher_id: ['', [Validators.required]],
      paiement_type: [1, [Validators.required]]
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
      return this.groupeService.create(this.form.value).subscribe((res: any) => {
        if (res == 500) {
          this.configService.showErrorAlert('Erreur Les données ne sont pas enregistrées');
        }
        if (res == 404) {
          this.configService.showErrorAlert('Error verifier type de la saise ou Déja exist');
        }
        if (res == 200) {
          this.configService.showSuccessAlert('Enregistrement effectuée.');
          //this route for go back to index after insert data
          this.router.navigateByUrl('groupes');
        }
      })
    }
  }
  getDatatypePaiement(val: any) {
    this.form.get('paiement_type')?.setValue(val.target.value);
  }

  getDataLevels(val: any) {   
    this.form.get('level_id')?.setValue(val.target.value);
  }

  getDataTeachers(val: any) {
    this.form.get('teacher_id')?.setValue(val.target.value);
  }
  getDataCycles(val: any) {   
    const id = val.target.value;
    this.groupeService.level(id).subscribe((data: any) => {
      this.levels = data.data;
    });
  }

  getDataMatiers(val: any) {
    const id = val.target.value;
    this.groupeService.teacher(id).subscribe((data: any) => {
      this.teachers = data.data;
    });
  }
  getMatiers() {
    this.matiereService.getAll().subscribe((data: any) => {
      this.matiers = data.data;
    });
  }

  getCycles() {
    this.cycleService.getAll().subscribe((data: any) => {
      this.cycles = data.data;
    });
  }
}
