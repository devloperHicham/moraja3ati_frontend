'use strict';

customElements.define('compodoc-menu', class extends HTMLElement {
    constructor() {
        super();
        this.isNormalMode = this.getAttribute('mode') === 'normal';
    }

    connectedCallback() {
        this.render(this.isNormalMode);
    }

    render(isNormalMode) {
        let tp = lithtml.html(`
        <nav>
            <ul class="list">
                <li class="title">
                    <a href="index.html" data-type="index-link">frontend documentation</a>
                </li>

                <li class="divider"></li>
                ${ isNormalMode ? `<div id="book-search-input" role="search"><input type="text" placeholder="Type to search"></div>` : '' }
                <li class="chapter">
                    <a data-type="chapter-link" href="index.html"><span class="icon ion-ios-home"></span>Getting started</a>
                    <ul class="links">
                        <li class="link">
                            <a href="overview.html" data-type="chapter-link">
                                <span class="icon ion-ios-keypad"></span>Overview
                            </a>
                        </li>
                        <li class="link">
                            <a href="index.html" data-type="chapter-link">
                                <span class="icon ion-ios-paper"></span>README
                            </a>
                        </li>
                                <li class="link">
                                    <a href="dependencies.html" data-type="chapter-link">
                                        <span class="icon ion-ios-list"></span>Dependencies
                                    </a>
                                </li>
                                <li class="link">
                                    <a href="properties.html" data-type="chapter-link">
                                        <span class="icon ion-ios-apps"></span>Properties
                                    </a>
                                </li>
                    </ul>
                </li>
                    <li class="chapter modules">
                        <a data-type="chapter-link" href="modules.html">
                            <div class="menu-toggler linked" data-bs-toggle="collapse" ${ isNormalMode ?
                                'data-bs-target="#modules-links"' : 'data-bs-target="#xs-modules-links"' }>
                                <span class="icon ion-ios-archive"></span>
                                <span class="link-name">Modules</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                        </a>
                        <ul class="links collapse " ${ isNormalMode ? 'id="modules-links"' : 'id="xs-modules-links"' }>
                            <li class="link">
                                <a href="modules/SharedModule.html" data-type="entity-link" >SharedModule</a>
                            </li>
                </ul>
                </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#components-links"' :
                            'data-bs-target="#xs-components-links"' }>
                            <span class="icon ion-md-cog"></span>
                            <span>Components</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="components-links"' : 'id="xs-components-links"' }>
                            <li class="link">
                                <a href="components/AddAbsStudentComponent.html" data-type="entity-link" >AddAbsStudentComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AddAbsTeachersComponent.html" data-type="entity-link" >AddAbsTeachersComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AddAffectStudentComponent.html" data-type="entity-link" >AddAffectStudentComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AddCaissesComponent.html" data-type="entity-link" >AddCaissesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AddCreditsComponent.html" data-type="entity-link" >AddCreditsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AddCyclesComponent.html" data-type="entity-link" >AddCyclesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AddDeponsesComponent.html" data-type="entity-link" >AddDeponsesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AddGroupesComponent.html" data-type="entity-link" >AddGroupesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AddLevelsComponent.html" data-type="entity-link" >AddLevelsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AddMatiersComponent.html" data-type="entity-link" >AddMatiersComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AddPaiementStudentsComponent.html" data-type="entity-link" >AddPaiementStudentsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AddPaiementTeachersComponent.html" data-type="entity-link" >AddPaiementTeachersComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AddRappelsComponent.html" data-type="entity-link" >AddRappelsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AddSchoolsComponent.html" data-type="entity-link" >AddSchoolsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AddStudentsComponent.html" data-type="entity-link" >AddStudentsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AddTeachersComponent.html" data-type="entity-link" >AddTeachersComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AddTypeDeponsesComponent.html" data-type="entity-link" >AddTypeDeponsesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AddUsersComponent.html" data-type="entity-link" >AddUsersComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/AppComponent.html" data-type="entity-link" >AppComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/EditAbsStudentComponent.html" data-type="entity-link" >EditAbsStudentComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/EditAbsTeachersComponent.html" data-type="entity-link" >EditAbsTeachersComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/EditAffectStudentComponent.html" data-type="entity-link" >EditAffectStudentComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/EditCaissesComponent.html" data-type="entity-link" >EditCaissesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/EditCreditsComponent.html" data-type="entity-link" >EditCreditsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/EditCyclesComponent.html" data-type="entity-link" >EditCyclesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/EditDeponsesComponent.html" data-type="entity-link" >EditDeponsesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/EditGroupesComponent.html" data-type="entity-link" >EditGroupesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/EditLevelsComponent.html" data-type="entity-link" >EditLevelsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/EditMatiersComponent.html" data-type="entity-link" >EditMatiersComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/EditPaiementStudentsComponent.html" data-type="entity-link" >EditPaiementStudentsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/EditPaiementTeachersComponent.html" data-type="entity-link" >EditPaiementTeachersComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/EditPasswordComponent.html" data-type="entity-link" >EditPasswordComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/EditRappelsComponent.html" data-type="entity-link" >EditRappelsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/EditSchoolsComponent.html" data-type="entity-link" >EditSchoolsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/EditStudentsComponent.html" data-type="entity-link" >EditStudentsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/EditTeachersComponent.html" data-type="entity-link" >EditTeachersComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/EditTypeDeponsesComponent.html" data-type="entity-link" >EditTypeDeponsesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/EditUsersComponent.html" data-type="entity-link" >EditUsersComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/FooterComponent.html" data-type="entity-link" >FooterComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/HeaderComponent.html" data-type="entity-link" >HeaderComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/HistoricPaiementStudentsComponent.html" data-type="entity-link" >HistoricPaiementStudentsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/HomeComponent.html" data-type="entity-link" >HomeComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/IncompletPaiementComponent.html" data-type="entity-link" >IncompletPaiementComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/IndexAbsStudentComponent.html" data-type="entity-link" >IndexAbsStudentComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/IndexAbsTeachersComponent.html" data-type="entity-link" >IndexAbsTeachersComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/IndexAffectStudentComponent.html" data-type="entity-link" >IndexAffectStudentComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/IndexCaissesComponent.html" data-type="entity-link" >IndexCaissesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/IndexCreditsComponent.html" data-type="entity-link" >IndexCreditsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/IndexCyclesComponent.html" data-type="entity-link" >IndexCyclesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/IndexDeponsesComponent.html" data-type="entity-link" >IndexDeponsesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/IndexGroupesComponent.html" data-type="entity-link" >IndexGroupesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/IndexLevelsComponent.html" data-type="entity-link" >IndexLevelsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/IndexMatiersComponent.html" data-type="entity-link" >IndexMatiersComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/IndexPaiementStudentsComponent.html" data-type="entity-link" >IndexPaiementStudentsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/IndexPaiementTeachersComponent.html" data-type="entity-link" >IndexPaiementTeachersComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/IndexRappelsComponent.html" data-type="entity-link" >IndexRappelsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/IndexSchoolsComponent.html" data-type="entity-link" >IndexSchoolsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/IndexStudentsComponent.html" data-type="entity-link" >IndexStudentsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/IndexTeachersComponent.html" data-type="entity-link" >IndexTeachersComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/IndexTypeDeponsesComponent.html" data-type="entity-link" >IndexTypeDeponsesComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/IndexUsersComponent.html" data-type="entity-link" >IndexUsersComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/NavComponent.html" data-type="entity-link" >NavComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/PageNotFoundComponent.html" data-type="entity-link" >PageNotFoundComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/ReceiptPaiementStudentsComponent.html" data-type="entity-link" >ReceiptPaiementStudentsComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/RetardPaiementComponent.html" data-type="entity-link" >RetardPaiementComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SigninComponent.html" data-type="entity-link" >SigninComponent</a>
                            </li>
                            <li class="link">
                                <a href="components/SignupComponent.html" data-type="entity-link" >SignupComponent</a>
                            </li>
                        </ul>
                    </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#classes-links"' :
                            'data-bs-target="#xs-classes-links"' }>
                            <span class="icon ion-ios-paper"></span>
                            <span>Classes</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="classes-links"' : 'id="xs-classes-links"' }>
                            <li class="link">
                                <a href="classes/AbsStudent.html" data-type="entity-link" >AbsStudent</a>
                            </li>
                            <li class="link">
                                <a href="classes/AbsTeacher.html" data-type="entity-link" >AbsTeacher</a>
                            </li>
                            <li class="link">
                                <a href="classes/AffectStudent.html" data-type="entity-link" >AffectStudent</a>
                            </li>
                            <li class="link">
                                <a href="classes/AffectTeacher.html" data-type="entity-link" >AffectTeacher</a>
                            </li>
                            <li class="link">
                                <a href="classes/Classe.html" data-type="entity-link" >Classe</a>
                            </li>
                            <li class="link">
                                <a href="classes/Credit.html" data-type="entity-link" >Credit</a>
                            </li>
                            <li class="link">
                                <a href="classes/Cycle.html" data-type="entity-link" >Cycle</a>
                            </li>
                            <li class="link">
                                <a href="classes/Deponse.html" data-type="entity-link" >Deponse</a>
                            </li>
                            <li class="link">
                                <a href="classes/EditPassword.html" data-type="entity-link" >EditPassword</a>
                            </li>
                            <li class="link">
                                <a href="classes/Groupe.html" data-type="entity-link" >Groupe</a>
                            </li>
                            <li class="link">
                                <a href="classes/Level.html" data-type="entity-link" >Level</a>
                            </li>
                            <li class="link">
                                <a href="classes/Login.html" data-type="entity-link" >Login</a>
                            </li>
                            <li class="link">
                                <a href="classes/Matiere.html" data-type="entity-link" >Matiere</a>
                            </li>
                            <li class="link">
                                <a href="classes/PayStudent.html" data-type="entity-link" >PayStudent</a>
                            </li>
                            <li class="link">
                                <a href="classes/Rappel.html" data-type="entity-link" >Rappel</a>
                            </li>
                            <li class="link">
                                <a href="classes/School.html" data-type="entity-link" >School</a>
                            </li>
                            <li class="link">
                                <a href="classes/Student.html" data-type="entity-link" >Student</a>
                            </li>
                            <li class="link">
                                <a href="classes/Teacher.html" data-type="entity-link" >Teacher</a>
                            </li>
                            <li class="link">
                                <a href="classes/TypeDeponse.html" data-type="entity-link" >TypeDeponse</a>
                            </li>
                            <li class="link">
                                <a href="classes/User.html" data-type="entity-link" >User</a>
                            </li>
                            <li class="link">
                                <a href="classes/User-1.html" data-type="entity-link" >User</a>
                            </li>
                        </ul>
                    </li>
                        <li class="chapter">
                            <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#injectables-links"' :
                                'data-bs-target="#xs-injectables-links"' }>
                                <span class="icon ion-md-arrow-round-down"></span>
                                <span>Injectables</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                            <ul class="links collapse " ${ isNormalMode ? 'id="injectables-links"' : 'id="xs-injectables-links"' }>
                                <li class="link">
                                    <a href="injectables/AbsStudentService.html" data-type="entity-link" >AbsStudentService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/AbsTeacherService.html" data-type="entity-link" >AbsTeacherService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/AffectStudentService.html" data-type="entity-link" >AffectStudentService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/AlertService.html" data-type="entity-link" >AlertService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/AuthService.html" data-type="entity-link" >AuthService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/CaisseService.html" data-type="entity-link" >CaisseService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/ClasseService.html" data-type="entity-link" >ClasseService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/ConfigService.html" data-type="entity-link" >ConfigService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/CreditService.html" data-type="entity-link" >CreditService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/CycleService.html" data-type="entity-link" >CycleService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/DataService.html" data-type="entity-link" >DataService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/DeponseService.html" data-type="entity-link" >DeponseService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/GroupeService.html" data-type="entity-link" >GroupeService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/HeaderService.html" data-type="entity-link" >HeaderService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/HomeService.html" data-type="entity-link" >HomeService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/LevelService.html" data-type="entity-link" >LevelService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/MatiereService.html" data-type="entity-link" >MatiereService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/PayStudentService.html" data-type="entity-link" >PayStudentService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/RappelService.html" data-type="entity-link" >RappelService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/SchoolService.html" data-type="entity-link" >SchoolService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/StudentService.html" data-type="entity-link" >StudentService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/TeacherService.html" data-type="entity-link" >TeacherService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/TypeDeponseService.html" data-type="entity-link" >TypeDeponseService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/UserService.html" data-type="entity-link" >UserService</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/UserService-1.html" data-type="entity-link" >UserService</a>
                                </li>
                            </ul>
                        </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#interfaces-links"' :
                            'data-bs-target="#xs-interfaces-links"' }>
                            <span class="icon ion-md-information-circle-outline"></span>
                            <span>Interfaces</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? ' id="interfaces-links"' : 'id="xs-interfaces-links"' }>
                            <li class="link">
                                <a href="interfaces/LoginError.html" data-type="entity-link" >LoginError</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/LoginSuccess.html" data-type="entity-link" >LoginSuccess</a>
                            </li>
                        </ul>
                    </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#miscellaneous-links"'
                            : 'data-bs-target="#xs-miscellaneous-links"' }>
                            <span class="icon ion-ios-cube"></span>
                            <span>Miscellaneous</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="miscellaneous-links"' : 'id="xs-miscellaneous-links"' }>
                            <li class="link">
                                <a href="miscellaneous/functions.html" data-type="entity-link">Functions</a>
                            </li>
                            <li class="link">
                                <a href="miscellaneous/typealiases.html" data-type="entity-link">Type aliases</a>
                            </li>
                            <li class="link">
                                <a href="miscellaneous/variables.html" data-type="entity-link">Variables</a>
                            </li>
                        </ul>
                    </li>
                    <li class="chapter">
                        <a data-type="chapter-link" href="coverage.html"><span class="icon ion-ios-stats"></span>Documentation coverage</a>
                    </li>
                    <li class="divider"></li>
                    <li class="copyright">
                        Documentation generated using <a href="https://compodoc.app/" target="_blank" rel="noopener noreferrer">
                            <img data-src="images/compodoc-vectorise.png" class="img-responsive" data-type="compodoc-logo">
                        </a>
                    </li>
            </ul>
        </nav>
        `);
        this.innerHTML = tp.strings;
    }
});