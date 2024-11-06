import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import Swal from 'sweetalert2';
import { MatiereService } from '../../services/matiere.service';
import { SharedModule } from '../../../../share/shared.model';
import { NgxSpinnerService } from 'ngx-spinner';
import { ConfigService } from '../../../../services/config.service';

@Component({
  selector: 'app-edit-matiers',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './edit-matiers.component.html',
  styleUrl: './edit-matiers.component.css'
})
export class EditMatiersComponent {
  form!: FormGroup;
  submitted = false;

  constructor(private fb: FormBuilder, private configService: ConfigService, private matiereService: MatiereService, private actRoute: ActivatedRoute, private router: Router, private spinner: NgxSpinnerService) { }

  ngOnInit(): void {
    this.getData(); //this for display data
    this.form = this.fb.group({
      name: new FormControl('', [Validators.required, Validators.pattern("^([a-zA-ZêéèëàöÉÈÊÀÖËç\\ ]{4,45})$")]),
      abr_name: new FormControl('', [Validators.required, Validators.pattern("^([a-zA-ZêéèëàöÉÈÊÀÖËç\ ]{2,4})$")])
    });
  }
  //@return response()
  get f() {
    return this.form.controls;
  }
  getData() {
    let id = this.actRoute.snapshot.paramMap.get('id');
    this.matiereService.show(id).subscribe((data) => {
      this.form.setValue({
        name: data.data['name'],
        abr_name: data.data['abr_name']
      });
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
      return this.matiereService.update(id, this.form.value).subscribe((res: any) => {
        if (res == 500) {
          this.configService.showErrorAlert('Erreur Les données ne sont pas enregistrées');
        }
        if (res == 404) {
          this.configService.showErrorAlert('Error verifier type de la saise ou Déja exist');
        }
        if (res == 200) {
          this.configService.showSuccessAlert('La modification avec enregistrement effectuée.');
          //this route for go back to index after insert data
          this.router.navigateByUrl('matiers');
        }
      })
    }
  }
}
