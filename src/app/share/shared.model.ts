import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { NgxSpinnerModule } from 'ngx-spinner';
import { HeaderComponent } from '../components/header/header.component';
import { NavComponent } from '../components/nav/nav.component';
import { AuthService } from '../auth/auth.service';
import { DataTablesModule } from 'angular-datatables';
import { CanvasJSAngularChartsModule } from '@canvasjs/angular-charts';


@NgModule({

  imports: [
    ReactiveFormsModule,
    NgxSpinnerModule,
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    HeaderComponent,
    NavComponent,
    DataTablesModule,
    CanvasJSAngularChartsModule
  ],
  exports: [
    ReactiveFormsModule,
    NgxSpinnerModule,
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    HeaderComponent,
    NavComponent
  ]
})
export class SharedModule {
}
export function initializerFactory(authService: AuthService) {
  return () => authService.refreshToken();
}
