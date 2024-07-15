import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { SharedModule } from '../../../share/shared.model';
import { AuthService } from '../../../auth/auth.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ConfigService } from '../../../services/config.service';
import { Login } from '../../../model/login';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-signin',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './signin.component.html',
  styleUrl: './signin.component.css'
})
export class SigninComponent {
  private readonly authSvc = inject(AuthService);
  private readonly formBuilder = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);
  private readonly configService = inject(ConfigService);
  private readonly spinner = inject(NgxSpinnerService);
  private readonly router = inject(Router);
  loginForm!: FormGroup;

  // Constructor with dependency injection
  constructor() { }

  ngOnInit() {
    this.loginForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  submit() {
    this.spinner.show();
    if (!this.loginForm.valid) {
      this.configService.showErrorAlert('Erreur de Connexion');
      this.spinner.hide();
      return;
    }
    this.authSvc.login(this.loginForm.value as Login).pipe(
      takeUntilDestroyed(this.destroyRef)
    ).subscribe(response => {
      if (response) {
        // If login is successful, reload the window
        this.router.navigate(['/']); // Navigate to dashboard or any other route
        window.location.reload();
      } else {
        // Handle login failure
        this.configService.showErrorAlert('Erreur : Login ou Mot de passe incorrect');
      }
      this.spinner.hide();
    });
  }
}