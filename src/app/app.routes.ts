import { Routes } from '@angular/router';
import { PageNotFoundComponent } from './components/page-not-found/page-not-found.component';
import { IndexSchoolsComponent } from './modules/settings/schools/index-schools/index-schools.component';
import { AddSchoolsComponent } from './modules/settings/schools/add-schools/add-schools.component';
import { EditSchoolsComponent } from './modules/settings/schools/edit-schools/edit-schools.component';
import { IndexCyclesComponent } from './modules/settings/cycles/index-cycles/index-cycles.component';
import { AddCyclesComponent } from './modules/settings/cycles/add-cycles/add-cycles.component';
import { EditCyclesComponent } from './modules/settings/cycles/edit-cycles/edit-cycles.component';
import { AddLevelsComponent } from './modules/settings/levels/add-levels/add-levels.component';
import { EditLevelsComponent } from './modules/settings/levels/edit-levels/edit-levels.component';
import { IndexMatiersComponent } from './modules/settings/matiers/index-matiers/index-matiers.component';
import { AddMatiersComponent } from './modules/settings/matiers/add-matiers/add-matiers.component';
import { EditMatiersComponent } from './modules/settings/matiers/edit-matiers/edit-matiers.component';
import { IndexGroupesComponent } from './modules/settings/groupes/index-groupes/index-groupes.component';
import { AddGroupesComponent } from './modules/settings/groupes/add-groupes/add-groupes.component';
import { EditGroupesComponent } from './modules/settings/groupes/edit-groupes/edit-groupes.component';
import { IndexLevelsComponent } from './modules/settings/levels/index-levels/index-levels.component';
import { HomeComponent } from './components/home/home.component';
import { IndexTeachersComponent } from './modules/teachers/inscriptions/index-teachers/index-teachers.component';
import { AddTeachersComponent } from './modules/teachers/inscriptions/add-teachers/add-teachers.component';
import { EditTeachersComponent } from './modules/teachers/inscriptions/edit-teachers/edit-teachers.component';
import { IndexStudentsComponent } from './modules/students/inscriptions/index-students/index-students.component';
import { EditStudentsComponent } from './modules/students/inscriptions/edit-students/edit-students.component';
import { AddStudentsComponent } from './modules/students/inscriptions/add-students/add-students.component';
import { IndexTypeDeponsesComponent } from './modules/settings/typedeponses/index-type-deponses/index-type-deponses.component';
import { AddTypeDeponsesComponent } from './modules/settings/typedeponses/add-type-deponses/add-type-deponses.component';
import { EditTypeDeponsesComponent } from './modules/settings/typedeponses/edit-type-deponses/edit-type-deponses.component';
import { IndexAffectStudentComponent } from './modules/students/affectations/index-affect-student/index-affect-student.component';
import { AddAffectStudentComponent } from './modules/students/affectations/add-affect-student/add-affect-student.component';
import { EditAffectStudentComponent } from './modules/students/affectations/edit-affect-student/edit-affect-student.component';
import { IndexAbsStudentComponent } from './modules/students/absances/index-abs-student/index-abs-student.component';
import { AddAbsStudentComponent } from './modules/students/absances/add-abs-student/add-abs-student.component';
import { EditAbsStudentComponent } from './modules/students/absances/edit-abs-student/edit-abs-student.component';
import { IndexCaissesComponent } from './modules/students/caisses/index-caisses/index-caisses.component';
import { AddCaissesComponent } from './modules/students/caisses/add-caisses/add-caisses.component';
import { EditCaissesComponent } from './modules/students/caisses/edit-caisses/edit-caisses.component';
import { IndexPaiementStudentsComponent } from './modules/students/paiements/index-paiement-students/index-paiement-students.component';
import { AddPaiementStudentsComponent } from './modules/students/paiements/add-paiement-students/add-paiement-students.component';
import { EditPaiementStudentsComponent } from './modules/students/paiements/edit-paiement-students/edit-paiement-students.component';
import { SignupComponent } from './components/login/signup/signup.component';
import { authGuard } from './auth/auth.guard';
import { SigninComponent } from './components/login/signin/signin.component';
import { accountGuard } from './auth/account.guard';
import { IndexAbsTeachersComponent } from './modules/teachers/absances/index-abs-teachers/index-abs-teachers.component';
import { AddAbsTeachersComponent } from './modules/teachers/absances/add-abs-teachers/add-abs-teachers.component';
import { EditAbsTeachersComponent } from './modules/teachers/absances/edit-abs-teachers/edit-abs-teachers.component';
import { IndexDeponsesComponent } from './modules/deponses/deponses/index-deponses/index-deponses.component';
import { AddDeponsesComponent } from './modules/deponses/deponses/add-deponses/add-deponses.component';
import { EditDeponsesComponent } from './modules/deponses/deponses/edit-deponses/edit-deponses.component';
import { IndexCreditsComponent } from './modules/deponses/credits/index-credits/index-credits.component';
import { AddCreditsComponent } from './modules/deponses/credits/add-credits/add-credits.component';
import { EditCreditsComponent } from './modules/deponses/credits/edit-credits/edit-credits.component';
import { IndexRappelsComponent } from './modules/students/rappels/index-rappels/index-rappels.component';
import { AddRappelsComponent } from './modules/students/rappels/add-rappels/add-rappels.component';
import { EditRappelsComponent } from './modules/students/rappels/edit-rappels/edit-rappels.component';
import { RetardPaiementComponent } from './components/alert/retard-paiement/retard-paiement.component';
import { IncompletPaiementComponent } from './components/alert/incomplet-paiement/incomplet-paiement.component';
import { IndexUsersComponent } from './modules/admin/users/index-users/index-users.component';
import { AddUsersComponent } from './modules/admin/users/add-users/add-users.component';
import { EditUsersComponent } from './modules/admin/users/edit-users/edit-users.component';
import { EditPasswordComponent } from './components/login/edit-password/edit-password.component';
import { HistoricPaiementStudentsComponent } from './modules/students/paiements/historic-paiement-students/historic-paiement-students.component';
import { ReceiptPaiementStudentsComponent } from './modules/students/paiements/receipt-paiement-students/receipt-paiement-students.component';


export const routes: Routes = [
    { path: '', title: 'Accuiel', pathMatch: 'full', redirectTo: 'home'},
    { path: 'home', title: 'Accuiel', component: HomeComponent, canActivate: [authGuard]},
    //********************** * to `alert` * *********************** 
    { path: 'retard-paiements', title: 'retard de paiement', component: RetardPaiementComponent, canActivate: [authGuard]},
    { path: 'incomplet-paiements', title: 'incomplet paiement', component: IncompletPaiementComponent, canActivate: [authGuard]},
    //********************** * to `Login` * *********************** 
    { path: 'login', title: 'Authentification', component: SigninComponent, canActivate: [accountGuard]},
    { path: 'signup', title: 'Register', component: SignupComponent, canActivate: [authGuard]},
    { path: 'edit-password', title: 'Modifier mot de passe', component: EditPasswordComponent, canActivate: [authGuard]},
    //********************** * users` * *********************** 
    { path: 'users', title: 'Utilisateurs', component: IndexUsersComponent, canActivate: [authGuard]},
    { path: 'add-users', title: 'Ajouter Utilisateur', component: AddUsersComponent, canActivate: [authGuard]},
    { path: 'edit-users/:id', title: 'Afficher Utilisateur', component: EditUsersComponent, canActivate: [authGuard]},
    //********************** * rappels` * *********************** 
    { path: 'rappels', title: 'Rappels', component: IndexRappelsComponent, canActivate: [authGuard]},
    { path: 'add-rappels', title: 'Ajouter Rappels', component: AddRappelsComponent, canActivate: [authGuard]},
    { path: 'edit-rappels/:id', title: 'Afficher Rappels', component: EditRappelsComponent, canActivate: [authGuard]},
    //********************** * credit` * *********************** 
    { path: 'credits', title: 'Crédit', component: IndexCreditsComponent, canActivate: [authGuard]},
    { path: 'add-credits', title: 'Ajouter Crédit', component: AddCreditsComponent, canActivate: [authGuard]},
    { path: 'edit-credits/:id', title: 'Afficher Crédit', component: EditCreditsComponent, canActivate: [authGuard]},
    //********************** * deponsess` * *********************** 
    { path: 'deponses', title: 'Déponse', component: IndexDeponsesComponent, canActivate: [authGuard]},
    { path: 'add-deponses', title: 'Ajouter Déponse', component: AddDeponsesComponent, canActivate: [authGuard]},
    { path: 'edit-deponses/:id', title: 'Afficher Déponse', component: EditDeponsesComponent, canActivate: [authGuard]},
    //********************** * to `Paiement students` * *********************** 
    { path: 'paiement-students/:id', title: 'Le Paiement', component: IndexPaiementStudentsComponent, canActivate: [authGuard]},
    { path: 'add-paiement-students/:id', title: 'Ajouter Le Paiement', component: AddPaiementStudentsComponent, canActivate: [authGuard]},
    { path: 'edit-paiement-students/:id', title: 'Afficher Le Paiement', component: EditPaiementStudentsComponent, canActivate: [authGuard]},
    { path: 'historic-paiement-students/:id', title: 'Historique Le Paiement', component: HistoricPaiementStudentsComponent, canActivate: [authGuard]},
    { path: 'receipt-paiement-students/:id', title: 'Télécharger réçu Le Paiement', component: ReceiptPaiementStudentsComponent, canActivate: [authGuard]},
     //********************** * to `caisse students` * *********************** 
    { path: 'caisse-students', title: 'La caisse', component: IndexCaissesComponent, canActivate: [authGuard]},
    { path: 'add-caisse-students', title: 'Ajouter La caisse', component: AddCaissesComponent, canActivate: [authGuard]},
    { path: 'edit-caisse-students/:id', title: 'Afficher La caisse', component: EditCaissesComponent, canActivate: [authGuard]},
    //********************** * to `abs students` * ***********************
    { path: 'abs-students', title: 'Les absances des etudients', component: IndexAbsStudentComponent, canActivate: [authGuard]},
    { path: 'add-abs-students', title: 'Ajouter L\'absances', component: AddAbsStudentComponent, canActivate: [authGuard]},
    { path: 'edit-abs-students/:id', title: 'Afficher L\'absances', component: EditAbsStudentComponent, canActivate: [authGuard]},
    //********************** * to `affect students` * ***********************
    { path: 'affect-students', title: 'Les etudients', component: IndexAffectStudentComponent, canActivate: [authGuard]},
    { path: 'add-affect-students', title: 'Ajouter L etudients(e)', component: AddAffectStudentComponent, canActivate: [authGuard]},
    { path: 'edit-affect-students/:id', title: 'Afficher L etudients(e)', component: EditAffectStudentComponent, canActivate: [authGuard]},
    //********************** * to `students` * ***********************
    { path: 'students', title: 'Les etudients', component: IndexStudentsComponent, canActivate: [authGuard]},
    { path: 'add-students', title: 'Ajouter L etudients(e)', component: AddStudentsComponent, canActivate: [authGuard]},
    { path: 'edit-students/:id', title: 'Afficher L etudients(e)', component: EditStudentsComponent, canActivate: [authGuard]},
    //********************** * to `abs students` * ***********************
    { path: 'abs-teachers', title: 'Les absances des enseignants', component: IndexAbsTeachersComponent, canActivate: [authGuard]},
    { path: 'add-abs-teachers', title: 'Ajouter L\'absances', component: AddAbsTeachersComponent, canActivate: [authGuard]},
    { path: 'edit-abs-teachers/:id', title: 'Afficher L\'absances', component: EditAbsTeachersComponent, canActivate: [authGuard]},
    //********************** * to `teachers` * ***********************
    { path: 'teachers', title: 'Les enseignantes', component: IndexTeachersComponent, canActivate: [authGuard]},
    { path: 'add-teachers', title: 'Ajouter L enseignant(e)', component: AddTeachersComponent, canActivate: [authGuard]},
    { path: 'edit-teachers/:id', title: 'Afficher L enseignant(e)', component: EditTeachersComponent, canActivate: [authGuard]},
    //********************** * to `Le Groupes` * ***********************
    { path: 'groupes', title: 'Le Groupe', component: IndexGroupesComponent, canActivate: [authGuard]},
    { path: 'add-groupes', title: 'Ajouter Le Groupe', component: AddGroupesComponent, canActivate: [authGuard]},
    { path: 'edit-groupes/:id', title: 'Afficher Le Groupe', component: EditGroupesComponent, canActivate: [authGuard]},
    //********************** * to `Le type-deponses` * ***********************
    { path: 'type-deponses', title: 'type dépenses', component: IndexTypeDeponsesComponent, canActivate: [authGuard]},
    { path: 'add-type-deponses', title: 'Ajouter Le type dépenses', component: AddTypeDeponsesComponent, canActivate: [authGuard]},
    { path: 'edit-type-deponses/:id', title: 'Afficher Le type dépenses', component: EditTypeDeponsesComponent, canActivate: [authGuard]},
    //********************** * to `Le Matière` * ***********************
    { path: 'matiers', title: 'Le Matière', component: IndexMatiersComponent, canActivate: [authGuard]},
    { path: 'add-matiers', title: 'Ajouter Le Matière', component: AddMatiersComponent, canActivate: [authGuard]},
    { path: 'edit-matiers/:id', title: 'Afficher Le Matière', component: EditMatiersComponent, canActivate: [authGuard]},
    //********************** * to `Le Niveau` * ***********************
    { path: 'levels', title: 'Le Niveau', component: IndexLevelsComponent, canActivate: [authGuard]},
    { path: 'add-levels', title: 'Ajouter Le Niveau', component: AddLevelsComponent, canActivate: [authGuard]},
    { path: 'edit-levels/:id', title: 'Afficher Le Niveau', component: EditLevelsComponent, canActivate: [authGuard]},
    //********************** * to `Le Cycle` * ***********************
    { path: 'cycles', title: 'Le Cycle', component: IndexCyclesComponent, canActivate: [authGuard]},
    { path: 'add-cycles', title: 'Ajouter Le Cycle', component: AddCyclesComponent, canActivate: [authGuard]},
    { path: 'edit-cycles/:id', title: 'Afficher Le Cycle', component: EditCyclesComponent, canActivate: [authGuard]},
    //********************** * to `Le centre` * ***********************
    { path: 'schools', title: 'Le centre', component: IndexSchoolsComponent, canActivate: [authGuard]},
    { path: 'add-schools', title: 'Ajouter Le centre', component: AddSchoolsComponent, canActivate: [authGuard]},
    { path: 'edit-schools/:id', title: 'Afficher Le centre', component: EditSchoolsComponent, canActivate: [authGuard]},
    {path: '**', component: PageNotFoundComponent}
];
