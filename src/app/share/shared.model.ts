import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { NgxSpinnerModule } from 'ngx-spinner';
import { HeaderComponent } from '../components/header/header.component';
import { NavComponent } from '../components/nav/nav.component';
import { DataTablesModule } from 'angular-datatables';
import { CanvasJSAngularChartsModule } from '@canvasjs/angular-charts';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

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
    CanvasJSAngularChartsModule,
  ],
  exports: [
    ReactiveFormsModule,
    NgxSpinnerModule,
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    HeaderComponent,
    NavComponent,
  ],
})
export class SharedModule {}
