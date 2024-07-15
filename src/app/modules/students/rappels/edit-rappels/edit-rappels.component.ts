import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SharedModule } from '../../../../share/shared.model';
import { ConfigService } from '../../../../services/config.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { ActivatedRoute, Router } from '@angular/router';
import { RappelService } from '../../services/rappel.service';
import { LevelService } from '../../../settings/services/level.service';

@Component({
  selector: 'app-edit-rappels',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './edit-rappels.component.html',
  styleUrl: './edit-rappels.component.css'
})
export class EditRappelsComponent {
  // Properties
  form!: FormGroup;
  submitted = false;
  subjectData: any[] = [];
  levels: any[] = [];
  selectedImage: File | null = null;

  // Constructor with dependency injection
  constructor(
    private fb: FormBuilder,
    private configService: ConfigService,
    private rappelService: RappelService,
    private levelService: LevelService,
    private router: Router,
    private spinner: NgxSpinnerService,
    private actRoute: ActivatedRoute
  ) { }

  // Lifecycle hook: ngOnInit
  ngOnInit(): void {
    this.buildForm();
    this.getLevels();
    this.getData();
  }

  // Method to build the form
  buildForm(): void {
    // Initializing the form group
    this.form = this.fb.group({
      full_name: ['', [Validators.required, Validators.pattern("^([a-zA-ZêéèëàöÉÈÊÀÖËç\\ ]{8,45})$")]],
      phone: ['', [Validators.required, Validators.pattern("^(0{1}[5678]{1}[0-9]{8})$")]],
      obs: ['', [Validators.required, Validators.pattern("^([a-zA-ZêéèëàöÉÈÊÀÖËç0-9]{1}[a-zA-ZêéèëàöÉÈÊÀÖËç0-9\-\.\'\°\_\:\,\(\)\+\;\ ]{4,255})$")]],
      level_id: ['', [Validators.required]],
    });
  }

  // Getter for accessing form controls
  get f() {
    return this.form.controls;
  }

  getData() {
    let id = this.actRoute.snapshot.paramMap.get('id');
    this.rappelService.show(id).subscribe((data) => {
      this.form.setValue({
        full_name: data.data['full_name'],
        phone: data.data['phone'],
        obs: data.data['obs'],
        level_id: data.data['level_id']
      });
    });
  }
  // Method to get today's date
  getTodayDate(): string {
    return this.configService.getTodayDate();
  }
  //set data to insert in database
  submit() {
    this.submitted = true;
    if (!this.form.valid) {
      return false;
    } else {
      this.spinner.show();/** spinner starts on init */
      let id = this.actRoute.snapshot.paramMap.get('id');
      return this.rappelService.update(id, this.form.value).subscribe((res: any) => {
        if (res == 500) {
          this.configService.showErrorAlert('Erreur Les données ne sont pas enregistrées');
        }
        if (res == 404) {
          this.configService.showErrorAlert('Error verifier type de la saise ou Déja exist');
        }
        if (res == 200) {
          this.configService.showSuccessAlert('Enregistrement effectuée.');
          //this route for go back to index after insert data
          this.router.navigateByUrl('rappels');
        }
      })
    }
  }
  system(val: any) {
    this.form.get('level_id')?.setValue(val.target.value);
  }

  // Method to get all cycles
  getLevels(): void {
    this.levelService.getAll().subscribe((data: any) => {
      this.levels = data.data;
    });
  }
}
