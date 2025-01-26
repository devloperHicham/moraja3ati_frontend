import { Routes } from '@angular/router';
import { authGuard } from './auth/auth.guard';
import { accountGuard } from './auth/account.guard';
import { PageNotFoundComponent } from './components/page-not-found/page-not-found.component';
import { HomeComponent } from './components/home/home.component';
import { SigninComponent } from './components/login/signin/signin.component';
import { EditPasswordComponent } from './components/login/edit-password/edit-password.component';
import { RetardPaiementComponent } from './components/alert/retard-paiement/retard-paiement.component';
import { IncompletPaiementComponent } from './components/alert/incomplet-paiement/incomplet-paiement.component';

export const routes: Routes = [
  { path: '', title: 'Accuiel', pathMatch: 'full', redirectTo: 'home' },
  {
    path: 'home',
    title: 'Accuiel',
    component: HomeComponent,
    canActivate: [authGuard],
  },
  //********************** * to `alert` * ***********************
  {
    path: 'retard-paiements',
    title: 'retard de paiement',
    component: RetardPaiementComponent,
    canActivate: [authGuard],
  },
  {
    path: 'incomplet-paiements',
    title: 'incomplet paiement',
    component: IncompletPaiementComponent,
    canActivate: [authGuard],
  },
  //********************** * to `Login` * ***********************
  {
    path: 'login',
    title: 'Authentification',
    component: SigninComponent,
    canActivate: [accountGuard],
  },
  {
    path: 'edit-password',
    title: 'Modifier mot de passe',
    component: EditPasswordComponent,
    canActivate: [authGuard],
  },
  //********************** * to admin module * ***********************
  {
    path: 'users',
    loadComponent: () =>
      import('./modules/admin/users/index-users/index-users.component').then(
        (c) => c.IndexUsersComponent,
      ),
    canActivate: [authGuard],
  },
  {
    path: 'add-users',
    loadComponent: () =>
      import('./modules/admin/users/add-users/add-users.component').then(
        (c) => c.AddUsersComponent,
      ),
    canActivate: [authGuard],
  },
  {
    path: 'edit-users/:id',
    loadComponent: () =>
      import('./modules/admin/users/edit-users/edit-users.component').then(
        (c) => c.EditUsersComponent,
      ),
    canActivate: [authGuard],
  },
  //********************** * to rappels module * ***********************
  {
    path: 'rappels',
    loadComponent: () =>
      import(
        './modules/students/rappels/index-rappels/index-rappels.component'
      ).then((c) => c.IndexRappelsComponent),
    canActivate: [authGuard],
  },
  {
    path: 'add-rappels',
    loadComponent: () =>
      import(
        './modules/students/rappels/add-rappels/add-rappels.component'
      ).then((c) => c.AddRappelsComponent),
    canActivate: [authGuard],
  },
  {
    path: 'edit-rappels/:id',
    loadComponent: () =>
      import(
        './modules/students/rappels/edit-rappels/edit-rappels.component'
      ).then((c) => c.EditRappelsComponent),
    canActivate: [authGuard],
  },
  //********************** * to credits module * ***********************
  {
    path: 'credits',
    loadComponent: () =>
      import(
        './modules/deponses/credits/index-credits/index-credits.component'
      ).then((c) => c.IndexCreditsComponent),
    canActivate: [authGuard],
  },
  {
    path: 'add-credits',
    loadComponent: () =>
      import(
        './modules/deponses/credits/add-credits/add-credits.component'
      ).then((c) => c.AddCreditsComponent),
    canActivate: [authGuard],
  },
  {
    path: 'edit-credits/:id',
    loadComponent: () =>
      import(
        './modules/deponses/credits/edit-credits/edit-credits.component'
      ).then((c) => c.EditCreditsComponent),
    canActivate: [authGuard],
  },
  //********************** * to deponses module * ***********************
  {
    path: 'deponses',
    loadComponent: () =>
      import(
        './modules/deponses/deponses/index-deponses/index-deponses.component'
      ).then((c) => c.IndexDeponsesComponent),
    canActivate: [authGuard],
  },
  {
    path: 'add-deponses',
    loadComponent: () =>
      import(
        './modules/deponses/deponses/add-deponses/add-deponses.component'
      ).then((c) => c.AddDeponsesComponent),
    canActivate: [authGuard],
  },
  {
    path: 'edit-deponses/:id',
    loadComponent: () =>
      import(
        './modules/deponses/deponses/edit-deponses/edit-deponses.component'
      ).then((c) => c.EditDeponsesComponent),
    canActivate: [authGuard],
  },
  //********************** * to paiement students module * ***********************
  {
    path: 'paiement-students/:id',
    loadComponent: () =>
      import(
        './modules/students/paiements/index-paiement-students/index-paiement-students.component'
      ).then((c) => c.IndexPaiementStudentsComponent),
    canActivate: [authGuard],
  },
  {
    path: 'add-paiement-students/:id',
    loadComponent: () =>
      import(
        './modules/students/paiements/add-paiement-students/add-paiement-students.component'
      ).then((c) => c.AddPaiementStudentsComponent),
    canActivate: [authGuard],
  },
  {
    path: 'edit-paiement-students/:id',
    loadComponent: () =>
      import(
        './modules/students/paiements/edit-paiement-students/edit-paiement-students.component'
      ).then((c) => c.EditPaiementStudentsComponent),
    canActivate: [authGuard],
  },
  {
    path: 'historic-paiement-students/:id',
    loadComponent: () =>
      import(
        './modules/students/paiements/historic-paiement-students/historic-paiement-students.component'
      ).then((c) => c.HistoricPaiementStudentsComponent),
    canActivate: [authGuard],
  },
  {
    path: 'annuler-paiement-students/:id',
    loadComponent: () =>
      import(
        './modules/students/paiements/annuler-paiement-students/annuler-paiement-students.component'
      ).then((c) => c.AnnulerPaiementStudentsComponent),
    canActivate: [authGuard],
  },
  {
    path: 'receipt-paiement-students/:id',
    loadComponent: () =>
      import(
        './modules/students/paiements/receipt-paiement-students/receipt-paiement-students.component'
      ).then((c) => c.ReceiptPaiementStudentsComponent),
    canActivate: [authGuard],
  },
  //********************** * to caisse students module * ***********************
  {
    path: 'caisse-students',
    loadComponent: () =>
      import(
        './modules/students/caisses/index-caisses/index-caisses.component'
      ).then((c) => c.IndexCaissesComponent),
    canActivate: [authGuard],
  },
  {
    path: 'add-caisse-students',
    loadComponent: () =>
      import(
        './modules/students/caisses/add-caisses/add-caisses.component'
      ).then((c) => c.AddCaissesComponent),
    canActivate: [authGuard],
  },
  {
    path: 'edit-caisse-students/:id',
    loadComponent: () =>
      import(
        './modules/students/caisses/edit-caisses/edit-caisses.component'
      ).then((c) => c.EditCaissesComponent),
    canActivate: [authGuard],
  },
  //********************** * to abs students module * ***********************
  {
    path: 'abs-students',
    loadComponent: () =>
      import(
        './modules/students/absances/index-abs-student/index-abs-student.component'
      ).then((c) => c.IndexAbsStudentComponent),
    canActivate: [authGuard],
  },
  {
    path: 'add-abs-students',
    loadComponent: () =>
      import(
        './modules/students/absances/add-abs-student/add-abs-student.component'
      ).then((c) => c.AddAbsStudentComponent),
    canActivate: [authGuard],
  },
  {
    path: 'edit-abs-students/:id',
    loadComponent: () =>
      import(
        './modules/students/absances/edit-abs-student/edit-abs-student.component'
      ).then((c) => c.EditAbsStudentComponent),
    canActivate: [authGuard],
  },
  //********************** * to affect students module * ***********************
  {
    path: 'affect-students',
    loadComponent: () =>
      import(
        './modules/students/affectations/index-affect-student/index-affect-student.component'
      ).then((c) => c.IndexAffectStudentComponent),
    canActivate: [authGuard],
  },
  {
    path: 'add-affect-students',
    loadComponent: () =>
      import(
        './modules/students/affectations/add-affect-student/add-affect-student.component'
      ).then((c) => c.AddAffectStudentComponent),
    canActivate: [authGuard],
  },
  {
    path: 'edit-affect-students/:id',
    loadComponent: () =>
      import(
        './modules/students/affectations/edit-affect-student/edit-affect-student.component'
      ).then((c) => c.EditAffectStudentComponent),
    canActivate: [authGuard],
  },
  //********************** * to students module * ***********************
  {
    path: 'students',
    loadComponent: () =>
      import(
        './modules/students/inscriptions/index-students/index-students.component'
      ).then((c) => c.IndexStudentsComponent),
    canActivate: [authGuard],
  },
  {
    path: 'add-students',
    loadComponent: () =>
      import(
        './modules/students/inscriptions/add-students/add-students.component'
      ).then((c) => c.AddStudentsComponent),
    canActivate: [authGuard],
  },
  {
    path: 'edit-students/:id',
    loadComponent: () =>
      import(
        './modules/students/inscriptions/edit-students/edit-students.component'
      ).then((c) => c.EditStudentsComponent),
    canActivate: [authGuard],
  },
  //********************** * to abs teachers module * ***********************
  {
    path: 'abs-teachers',
    loadComponent: () =>
      import(
        './modules/teachers/absances/index-abs-teachers/index-abs-teachers.component'
      ).then((c) => c.IndexAbsTeachersComponent),
    canActivate: [authGuard],
  },
  {
    path: 'add-abs-teachers',
    loadComponent: () =>
      import(
        './modules/teachers/absances/add-abs-teachers/add-abs-teachers.component'
      ).then((c) => c.AddAbsTeachersComponent),
    canActivate: [authGuard],
  },
  {
    path: 'edit-abs-teachers/:id',
    loadComponent: () =>
      import(
        './modules/teachers/absances/edit-abs-teachers/edit-abs-teachers.component'
      ).then((c) => c.EditAbsTeachersComponent),
    canActivate: [authGuard],
  },
  //********************** * to teachers module * ***********************
  {
    path: 'teachers',
    loadComponent: () =>
      import(
        './modules/teachers/inscriptions/index-teachers/index-teachers.component'
      ).then((c) => c.IndexTeachersComponent),
    canActivate: [authGuard],
  },
  {
    path: 'add-teachers',
    loadComponent: () =>
      import(
        './modules/teachers/inscriptions/add-teachers/add-teachers.component'
      ).then((c) => c.AddTeachersComponent),
    canActivate: [authGuard],
  },
  {
    path: 'edit-teachers/:id',
    loadComponent: () =>
      import(
        './modules/teachers/inscriptions/edit-teachers/edit-teachers.component'
      ).then((c) => c.EditTeachersComponent),
    canActivate: [authGuard],
  },
  //********************** * to groupes module * ***********************
  {
    path: 'groupes',
    loadComponent: () =>
      import(
        './modules/settings/groupes/index-groupes/index-groupes.component'
      ).then((c) => c.IndexGroupesComponent),
    canActivate: [authGuard],
  },
  {
    path: 'add-groupes',
    loadComponent: () =>
      import(
        './modules/settings/groupes/add-groupes/add-groupes.component'
      ).then((c) => c.AddGroupesComponent),
    canActivate: [authGuard],
  },
  {
    path: 'edit-groupes/:id',
    loadComponent: () =>
      import(
        './modules/settings/groupes/edit-groupes/edit-groupes.component'
      ).then((c) => c.EditGroupesComponent),
    canActivate: [authGuard],
  },
  //********************** * to type deponses module * ***********************
  {
    path: 'type-deponses',
    loadComponent: () =>
      import(
        './modules/settings/typedeponses/index-type-deponses/index-type-deponses.component'
      ).then((c) => c.IndexTypeDeponsesComponent),
    canActivate: [authGuard],
  },
  {
    path: 'add-type-deponses',
    loadComponent: () =>
      import(
        './modules/settings/typedeponses/add-type-deponses/add-type-deponses.component'
      ).then((c) => c.AddTypeDeponsesComponent),
    canActivate: [authGuard],
  },
  {
    path: 'edit-type-deponses/:id',
    loadComponent: () =>
      import(
        './modules/settings/typedeponses/edit-type-deponses/edit-type-deponses.component'
      ).then((c) => c.EditTypeDeponsesComponent),
    canActivate: [authGuard],
  },
  //********************** * to matiers module * ***********************
  {
    path: 'matiers',
    loadComponent: () =>
      import(
        './modules/settings/matiers/index-matiers/index-matiers.component'
      ).then((c) => c.IndexMatiersComponent),
    canActivate: [authGuard],
  },
  {
    path: 'add-matiers',
    loadComponent: () =>
      import(
        './modules/settings/matiers/add-matiers/add-matiers.component'
      ).then((c) => c.AddMatiersComponent),
    canActivate: [authGuard],
  },
  {
    path: 'edit-matiers/:id',
    loadComponent: () =>
      import(
        './modules/settings/matiers/edit-matiers/edit-matiers.component'
      ).then((c) => c.EditMatiersComponent),
    canActivate: [authGuard],
  },
  //********************** * to levels module * ***********************
  {
    path: 'levels',
    loadComponent: () =>
      import(
        './modules/settings/levels/index-levels/index-levels.component'
      ).then((c) => c.IndexLevelsComponent),
    canActivate: [authGuard],
  },
  {
    path: 'add-levels',
    loadComponent: () =>
      import('./modules/settings/levels/add-levels/add-levels.component').then(
        (c) => c.AddLevelsComponent,
      ),
    canActivate: [authGuard],
  },
  {
    path: 'edit-levels/:id',
    loadComponent: () =>
      import(
        './modules/settings/levels/edit-levels/edit-levels.component'
      ).then((c) => c.EditLevelsComponent),
    canActivate: [authGuard],
  },
  //********************** * to cycles module * ***********************
  {
    path: 'cycles',
    loadComponent: () =>
      import(
        './modules/settings/cycles/index-cycles/index-cycles.component'
      ).then((c) => c.IndexCyclesComponent),
    canActivate: [authGuard],
  },
  {
    path: 'add-cycles',
    loadComponent: () =>
      import('./modules/settings/cycles/add-cycles/add-cycles.component').then(
        (c) => c.AddCyclesComponent,
      ),
    canActivate: [authGuard],
  },
  {
    path: 'edit-cycles/:id',
    loadComponent: () =>
      import(
        './modules/settings/cycles/edit-cycles/edit-cycles.component'
      ).then((c) => c.EditCyclesComponent),
    canActivate: [authGuard],
  },
  //********************** * to schools module * ***********************
  {
    path: 'schools',
    loadComponent: () =>
      import(
        './modules/settings/schools/index-schools/index-schools.component'
      ).then((c) => c.IndexSchoolsComponent),
    canActivate: [authGuard],
  },
  {
    path: 'add-schools',
    loadComponent: () =>
      import(
        './modules/settings/schools/add-schools/add-schools.component'
      ).then((c) => c.AddSchoolsComponent),
    canActivate: [authGuard],
  },
  {
    path: 'edit-schools/:id',
    loadComponent: () =>
      import(
        './modules/settings/schools/edit-schools/edit-schools.component'
      ).then((c) => c.EditSchoolsComponent),
    canActivate: [authGuard],
  },

  { path: '**', component: PageNotFoundComponent },
];
