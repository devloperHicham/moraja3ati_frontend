import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { SharedModule } from '../../../share/shared.model';
import { NgxSpinnerService } from 'ngx-spinner';
import { ConfigService } from '../../../services/config.service';
import { UserService } from '../../../modules/admin/services/user.service';
import { AuthService } from '../../../auth/auth.service';

@Component({
  selector: 'app-edit-password',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './edit-password.component.html',
  styleUrl: './edit-password.component.css'
})
export class EditPasswordComponent implements OnInit {
  form!: FormGroup;
  submitted = false;

  constructor(private fb: FormBuilder, private configService: ConfigService, private authService: AuthService, private userService: UserService, private router: Router, private spinner: NgxSpinnerService) { }

  ngOnInit(): void {
    this.form = this.fb.group({
      old_password: new FormControl('', [
        Validators.required,
        Validators.pattern("^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[!@#\$%\^&\*])[a-zA-Z\\d!@#\$%\^&\*]{8,25}$")
      ]),
      new_password: new FormControl('', [
        Validators.required,
        Validators.pattern("^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[!@#\$%\^&\*])[a-zA-Z\\d!@#\$%\^&\*]{8,25}$")
      ]),
      confirm_password: new FormControl('', [
        Validators.required,
        Validators.pattern("^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[!@#\$%\^&\*])[a-zA-Z\\d!@#\$%\^&\*]{8,25}$")
      ])
    }, { validator: this.passwordMatchValidator });
    
  }

  passwordMatchValidator(formGroup: FormGroup) {
    const new_password = formGroup.get('new_password')?.value;
    const confirm_password = formGroup.get('confirm_password')?.value;
  
    return new_password === confirm_password ? null : { mismatch: true };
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
      return this.userService.editPassword(this.form.value).subscribe((res: any) => {
        if (res == 500) {
          this.configService.showErrorAlert('Erreur Les données ne sont pas enregistrées');
        }
        if (res == 404) {
          this.configService.showErrorAlert('Error verifier type de la saise ou Déja exist');
        }
        if (res == 403) {
          this.configService.showErrorAlert('Le mot de passe actuel est incorrect');
        }
        if (res == 422) {
          this.configService.showErrorAlert('Error veuillez vérifier la saisie du nouveau mot de passe et de la confirmation, s\'il vous plaît.');
        }
        if (res == 200) {
          this.configService.showSuccessAlert('Enregistrement effectuée.');
          //this route for go back to index after insert data
          this.authService.logout();
        }
      })
    }
  }
}
