import { Component, OnInit } from '@angular/core';
import { SharedModule } from '../../../share/shared.model'; // Fix import name
import { AuthService } from '../../../auth/auth.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ConfigService } from '../../../services/config.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signin',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './signin.component.html',
  styleUrls: ['./signin.component.css'],
})
export class SigninComponent implements OnInit {
  form!: FormGroup;
  isLoading = false;
  submitted = false;
  errorMessage: string | null = null;

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private configService: ConfigService,
    private spinner: NgxSpinnerService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.form = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  //@return response()
  get f() {
    return this.form.controls;
  }

  //set data to insert in database
  submit(): void {
    this.submitted = true;
    if (this.form.invalid) {
      this.configService.showErrorAlert('Erreur de Connexion');
      return;
    }
    
    this.isLoading = true;
    this.spinner.show();
    this.authService.login(this.form.value).subscribe({
      next: () => {
        this.isLoading = false;
        this.errorMessage = null;
      },
      error: () => {
        this.spinner.hide();
        this.isLoading = false;
        this.configService.showErrorAlert('Erreur de Connexion');
      },
    });
  }
}
