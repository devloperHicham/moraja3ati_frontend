import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { SharedModule } from '../../../share/shared.model';
import { NgxSpinnerService } from 'ngx-spinner';
import { ConfigService } from '../../../services/config.service';
import { UserService } from '../../../modules/admin/services/user.service';
import { AuthService } from '../../../auth/auth.service';
import { ApiResponse } from '../../../model/api-response';
import { Router } from '@angular/router';

@Component({
  selector: 'app-edit-password',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './edit-password.component.html',
  styleUrl: './edit-password.component.css',
})
export class EditPasswordComponent implements OnInit {
  form!: FormGroup;
  submitted = false;

  constructor(
    private fb: FormBuilder,
    private configService: ConfigService,
    private authService: AuthService,
    private userService: UserService,
    private router: Router,
    private spinner: NgxSpinnerService,
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group(
      {
        old_password: new FormControl('', [Validators.required]),
        new_password: new FormControl('', [Validators.required]),
        confirm_password: new FormControl('', [Validators.required]),
      },
      { validator: this.passwordMatchValidator },
    );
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
  submit(): void {
    this.submitted = true;
    if (this.form.invalid) {
      this.configService.showErrorAlert(
        'Veuillez corriger les erreurs dans le formulaire.',
      );
      return;
    }
    this.spinner.show();
    this.userService.editPassword(this.form.value).subscribe({
      next: (res: ApiResponse<void>) => {
        this.spinner.hide();
        if (res.success) {
          this.configService.showSuccessAlert(res.message || 'Action réussie.');
          //this route for go back to index after insert data
          this.authService.logout();
        } else {
          this.configService.showErrorAlert(
            res.message || 'Une erreur s’est produite.',
          );
        }
      },
      error: () => {
        this.spinner.hide();
        this.configService.showErrorAlert(
          "Une erreur est survenue lors de l'enregistrement.",
        );
      },
    });
  }
}
