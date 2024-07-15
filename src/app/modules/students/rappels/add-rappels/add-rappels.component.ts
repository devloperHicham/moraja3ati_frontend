import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SharedModule } from '../../../../share/shared.model';
import { ConfigService } from '../../../../services/config.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { Router } from '@angular/router';
import { RappelService } from '../../services/rappel.service';
import { LevelService } from '../../../settings/services/level.service';

@Component({
  selector: 'app-add-rappels',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './add-rappels.component.html',
  styleUrl: './add-rappels.component.css'
})
export class AddRappelsComponent {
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
    private spinner: NgxSpinnerService
  ) { }

  // Lifecycle hook: ngOnInit
  ngOnInit(): void {
    this.buildForm();
    this.getLevels();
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
      return this.rappelService.create(this.form.value).subscribe((res: any) => {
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
