import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { SharedModule } from '../../../share/shared.model'; // Fix import name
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
  styleUrls: ['./signin.component.css']
})
export class SigninComponent implements OnInit {
  private readonly authSvc = inject(AuthService);
  private readonly formBuilder = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);
  private readonly configService = inject(ConfigService);
  private readonly spinner = inject(NgxSpinnerService);
  private readonly router = inject(Router);
  form!: FormGroup;

  ngOnInit() {
    this.buildForm();
  }

  buildForm(): void {
    this.form = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]],
    });
  }

  submit() {
    this.spinner.show();
    if (!this.form.valid) {
      this.configService.showErrorAlert('Erreur de Connexion');
      this.spinner.hide();
      return;
    }

    this.authSvc.login(this.form.value as Login).pipe(
      takeUntilDestroyed(this.destroyRef)
    ).subscribe({
      next: response => { 
        if (response) {
          this.router.navigate(['/']);
          window.location.reload();  // This will force a full page refresh
        } else {
          this.configService.showErrorAlert('Erreur : Login ou Mot de passe incorrect');
        }
        this.spinner.hide();
      },
      error: () => {
        this.configService.showErrorAlert('Erreur de Connexion');
        this.spinner.hide();
      }
    });
  }
}
