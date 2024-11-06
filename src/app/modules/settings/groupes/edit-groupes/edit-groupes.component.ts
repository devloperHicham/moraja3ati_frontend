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
  selector: 'app-edit-groupes',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './edit-groupes.component.html',
  styleUrl: './edit-groupes.component.css'
})
export class EditGroupesComponent {
  form!: FormGroup;
  submitted = false;
  cycles: any = [];
  matiers: any = [];
  levels: any = [];
  teachers: any = [];

  constructor(private fb: FormBuilder, private teacherService: TeacherService, private levelSevice: LevelService, private configService: ConfigService, private matiereService: MatiereService, private cycleService: CycleService, private groupeService: GroupeService, private actRoute: ActivatedRoute, private router: Router, private spinner: NgxSpinnerService) { }

  ngOnInit(): void {
    this.getCycles(); //this for display data
    this.getMatiers(); //this for display data
    this.getData(); //this for display data
    this.form = this.fb.group({
      name: new FormControl('', [Validators.required, Validators.pattern("^([a-zA-ZêéèëàöÉÈÊÀÖËç0-9\ ]{4,45})$")]),
      price: ['', [Validators.required, Validators.pattern("^[0-9]+(\.[0-9]{1,2})?$")]],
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
  getData() {
    let id = this.actRoute.snapshot.paramMap.get('id');
    this.groupeService.show(id).subscribe((data) => {
      this.form.setValue({
        name: data.data['name'],
        price: data.data['price'],
        nbr_seance: data.data['nbr_seance'],
        cycle_id: data.data['cycle_id'],
        level_id: data.data['level_id'],
        matiere_id: data.data['matiere_id'],
        teacher_id: data.data['teacher_id'],
        paiement_type: data.data['paiement_type']
      });
      this.getDataLevelEdits(data.data['cycle_id']);// Load levels based on the selected cycle
      this.getDataTeacherEdits(data.data['matiere_id']);// Load teachers based on the selected matiere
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
      return this.groupeService.update(id, this.form.value).subscribe((res: any) => {
        if (res == 500) {
          this.configService.showErrorAlert('Erreur Les données ne sont pas enregistrées');
        }
        if (res == 404) {
          this.configService.showErrorAlert('Error verifier type de la saise ou Déja exist');
        }
        if (res == 600) {
          this.configService.showErrorAlert('Erreur : Ce groupe existe déjà');
        }
        if (res == 200) {
          this.configService.showSuccessAlert('Enregistrement effectuée.');
          //this route for go back to index after insert data
          this.router.navigateByUrl('groupes');
        }
      })
    }
  }
  // Update paiement type value in form
  getDatatypePaiement(val: any) {
    this.form.get('paiement_type')?.setValue(val.target.value);
  }

  // Update level_id value in form
  getDataLevels(val: any) {
    this.form.get('level_id')?.setValue(val.target.value);
  }

  // Update teacher_id value in form
  getDataTeachers(val: any) {
    this.form.get('teacher_id')?.setValue(val.target.value);
  }

  // Fetch levels based on the selected cycle
  getDataLevelEdits(cycleId: number) {
    this.groupeService.level(cycleId).subscribe((data: any) => {
      this.levels = data.data;
    });
  }

  // Fetch teachers based on the selected matiere
  getDataTeacherEdits(matiereId: number) {
    this.groupeService.teacher(matiereId).subscribe((data: any) => {
      this.teachers = data.data;
    });
  }

  // Fetch levels based on the selected cycle
  getDataCycles(val: any) {
    this.groupeService.level(val.target.value).subscribe((data: any) => {
      this.levels = data.data;  
      this.form.get('level_id')?.setValue(''); // Clear the level_id field
    });
  }

  // Fetch teachers based on the selected matiere
  getDataMatiers(val: any) {
    this.groupeService.teacher(val.target.value).subscribe((data: any) => {
      this.teachers = data.data;
      this.form.get('teacher_id')?.setValue(''); // Clear the teacher_id field
    });
  }

  // Fetch all matiers
  getMatiers() {
    this.matiereService.getAll().subscribe((data: any) => {
      this.matiers = data.data;
    });
  }

  // Fetch all cycles
  getCycles() {
    this.cycleService.getAll().subscribe((data: any) => {
      this.cycles = data.data;
    });
  }
}