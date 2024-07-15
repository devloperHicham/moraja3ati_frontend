import { Component, ElementRef, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ConfigService } from '../../../../services/config.service';
import { PayStudentService } from '../../services/pay-student.service';
import { SharedModule } from '../../../../share/shared.model';
import { ClasseService } from '../../services/classe.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AbstractControl, FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-index-paiement-students',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './index-paiement-students.component.html',
  styleUrl: './index-paiement-students.component.css'
})
export class IndexPaiementStudentsComponent {

  formNew!: FormGroup;
  formPartiel!: FormGroup;
  newSubmitted = false;
  PartielSubmitted = false;
  paiements: any[] = [];
  paiement_details: any[] = [];
  paiement_not_actives: any[] = [];
  paiement_recus: any[] = [];
  students: any | null = null;
  matiers: any[] = [];
  student_id: number | null = null;
  imageName: string | null = null;
  imageData: string | null = null;
  sumMatiers: number = 0;
  priceReste: number = 0;
  priceGet: number = 0;
  priceTotal: number = 0;
  payment_id!: number;

  constructor(private modalService: NgbModal, private fb: FormBuilder, private classeService: ClasseService, private configService: ConfigService, private payStudentService: PayStudentService, private actRoute: ActivatedRoute, private router: Router, private spinner: NgxSpinnerService) { }

  ngOnInit(): void {
    this.getData(); //this for display data
    this.getDataMaiers(); //this for display matiers
    this.initializeFormNew();
    this.initializeFormPartiel();
    this.getNotActivePaiement();
    this.getRecuPaiement();
  }
  private initializeFormNew(): void {
    let id = this.actRoute.snapshot.paramMap.get('id');
    this.formNew = this.fb.group({
      date: new FormControl(this.configService.getTodayDate(), [Validators.required]),
      student_id: new FormControl(id, [Validators.required]),
      classe_id: this.fb.array([], Validators.required) // Initialize as FormArray // Initialize as FormArray 
    });
  }

  private initializeFormPartiel(): void {
    let id = this.actRoute.snapshot.paramMap.get('id');
    this.formPartiel = this.fb.group({
      date: new FormControl(this.configService.getTodayDate(), [Validators.required]),
      student_id: new FormControl(id, [Validators.required]),
      payment_id: ['', [Validators.required]],
      price_get: ['', [Validators.required, Validators.pattern("^([0-9]{1,4})$")]],
      obs: ['', [Validators.pattern("^([a-zA-ZêéèëàöÉÈÊÀÖËç0-9]{1}[a-zA-ZêéèëàöÉÈÊÀÖËç0-9\-\.\'\°\_\:\,\(\)\+\;\ ]{4,255})$")]]
    });
  }
  //@return response()
  get f() {
    return this.formNew.controls;
  }

  //@return response()
  get d() {
    return this.formPartiel.controls;
  }

  getData() {
    let id = this.actRoute.snapshot.paramMap.get('id');
    this.payStudentService.show(id).subscribe((data) => {
      this.paiements = data.data.payments
      this.students = data.data.students
    });
  }

  getDataMaiers() {
    this.sumMatiers = 0;
    let student_id = this.actRoute.snapshot.paramMap.get('id');
    // Récupérer le nom complet de student
    this.classeService.show(student_id).subscribe((data: any) => {
      this.matiers = data.data;

      // Accumulate the price of each matier
      this.matiers.forEach((matier: any) => {
        this.sumMatiers += Number(matier.price) || 0;
      });
    });
  }
  //set data to insert new paiement in database
  submitNew() {
    this.newSubmitted = true;
    if (!this.formNew.valid) {
      return false;
    } else {
      let student_id = this.actRoute.snapshot.paramMap.get('id');
      this.spinner.show();/** spinner starts on init */
      return this.payStudentService.create(this.formNew.value).subscribe((res: any) => {
        if (res == 500) {
          this.configService.showErrorAlert('Erreur : Les données ne sont pas enregistrées');
        }
        if (res == 404) {
          this.configService.showErrorAlert('Error : verifier type de la saise ou Déja exist');
        }
        if (res == 700) {
          this.configService.showErrorAlert('Erreur : vérifiez si le mois de la saisie existe déjà.');
        }
        if (res == 200) {
          this.dismissModal('closeNewModal');
          this.configService.showSuccessAlert('Enregistrement effectuée.');

          this.ngOnInit(); // Call ngOnInit to reload the component // Refresh data
          this.router.navigateByUrl('paiement-students/' + student_id); //this route for go back to index after insert data
        }
      })
    }
  }
  submitPartiel() {
    this.PartielSubmitted = true;
    if (!this.formPartiel.valid) {
      return false;
    } else {
      let student_id = this.actRoute.snapshot.paramMap.get('id');
      let paiement_id =  this.formPartiel.value.payment_id;
      this.spinner.show();/** spinner starts on init */
      return this.payStudentService.update(paiement_id, this.formPartiel.value).subscribe((res: any) => {
        if (res == 500) {
          this.configService.showErrorAlert('Erreur : Les données ne sont pas enregistrées');
        }
        if (res == 404) {
          this.configService.showErrorAlert('Error : verifier type de la saise ou Déja exist');
        }
        if (res == 700) {
          this.configService.showErrorAlert('Erreur : Veuillez vérifier que le montant saisi est supérieur au montant restant.');
        }
        if (res == 200) {
          this.dismissModal('closePartielModal');
          this.configService.showSuccessAlert('Enregistrement effectuée.');

          this.ngOnInit(); // Call ngOnInit to reload the component // Refresh data
          this.router.navigateByUrl('paiement-students/' + student_id); //this route for go back to index after insert data
        }
      })
    }
  }
  dismissModal(id: string) {
    const modal = document.getElementById(id);
    const modalBackdrop = document.getElementsByClassName('modal-backdrop')[0];

    if (modal) {
      modal.classList.remove('show');
      modal.setAttribute('aria-modal', 'false');
      modal.setAttribute('aria-hidden', 'true');
      modal.style.display = 'none';
    }
    if (modalBackdrop) {
      modalBackdrop.remove(); // Remove the modal backdrop
    }
    document.body.classList.remove('modal-open');
  }
  CloseDetailPaiement() {
    // Refresh data
    this.ngOnInit(); // Call ngOnInit to reload the component
  }
  // Method to get today's date
  getTodayDate(): string {
    return this.configService.getTodayDate();
  }

  getDataDates(val: any): void {
    const id = val.target.value;
    //date.get('date')?.setValue(id);
  }

  getNotActivePaiement() {
    let student_id = this.actRoute.snapshot.paramMap.get('id');
    this.payStudentService.showNotActivePaiement(student_id).subscribe((data: any) => {
      this.paiement_not_actives = data.data;
    });
  }

  getRecuPaiement() {
    let student_id = this.actRoute.snapshot.paramMap.get('id');
    this.payStudentService.showRecuPaiement(student_id).subscribe((data: any) => {
      this.paiement_recus = data.data;
    });
  }

  ShowDeleteButton(validationDate: Date): boolean {
    const oneWeekInMilliseconds = 30 * 24 * 60 * 60 * 1000; // One week in milliseconds

    // Calculate the difference between current date and validation date
    const currentDate = new Date();
    const difference = currentDate.getTime() - new Date(validationDate).getTime();

    // Return true if less than or equal to one week has passed, false otherwise
    return difference <= oneWeekInMilliseconds;
  }

  validePaiement(id: any, i: any) {
    Swal.fire({
      title: 'Etes-vous sûr de vouloir Valider?',
      icon: 'error',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Oui',
      cancelButtonText: 'Non'
    }).then((result) => {
      if (result.isConfirmed) {
        this.payStudentService.valide(id).subscribe((data: any) => {
          console.log(data)
          if (data == 500) {
            this.configService.showErrorAlert('Erreur Les données ne sont pas validé');
          }
          if (data == 404) {
            this.configService.showErrorAlert('les données pas trouvé.');
          }
          if (data == 200) {
            this.ngOnInit(); // Call ngOnInit to reload the component
            this.configService.showSuccessAlert('La validation avec enregistrement effectuée.');
          }
        });
      }
    })
  }

  deleteDetailpayments(id: any, i: any) {
    Swal.fire({
      title: 'Etes-vous sûr de vouloir supprimer?',
      icon: 'error',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Oui',
      cancelButtonText: 'Non'
    }).then((result) => {
      if (result.isConfirmed) {
        this.payStudentService.delateDetailpayments(id).subscribe((data: any) => {
          if (data == 500) {
            this.configService.showErrorAlert('Erreur Les données ne sont pas supprimé');
          }
          if (data == 404) {
            this.configService.showErrorAlert('les données pas trouvé.');
          }
          if (data == 200) {
            // Remove the deleted row from the DataTable
            this.paiement_details.splice(i, 1);
            this.configService.showSuccessAlert('La suppression avec enregistrement effectuée.');
          }
        });
      }
    })
  }

  deleteDayments(id: any, i: any) {
    Swal.fire({
      title: 'Etes-vous sûr de vouloir supprimer?',
      icon: 'error',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Oui',
      cancelButtonText: 'Non'
    }).then((result) => {
      if (result.isConfirmed) {
        this.payStudentService.delete(id).subscribe((data: any) => {
          if (data == 500) {
            this.configService.showErrorAlert('Erreur Les données ne sont pas supprimé');
          }
          if (data == 404) {
            this.configService.showErrorAlert('les données pas trouvé.');
          }
          if (data == 200) {
            // Remove the deleted row from the DataTable
            this.paiements.splice(i, 1);
            this.configService.showSuccessAlert('La suppression avec enregistrement effectuée.');
          }
        });
      }
    })
  }

  activePayments(id: any, i: any) {
    Swal.fire({
      title: 'Etes-vous sûr de vouloir active?',
      icon: 'error',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Oui',
      cancelButtonText: 'Non'
    }).then((result) => {
      if (result.isConfirmed) {
        this.payStudentService.active(id).subscribe((data: any) => {
          if (data == 500) {
            this.configService.showErrorAlert('Erreur Les données ne sont pas supprimé');
          }
          if (data == 404) {
            this.configService.showErrorAlert('les données pas trouvé.');
          }
          if (data == 200) {
            // Remove the deleted row from the DataTable
            this.paiement_not_actives.splice(i, 1);
            this.configService.showSuccessAlert('L\'activation avec enregistrement effectuée.');
          }
        });
      }
    })
  }

  downloadRecu(id:any) {
    this.payStudentService.downloadReceiptpayments(id).subscribe({
      next: (data: Blob) => {
        const file = new Blob([data], { type: 'application/pdf' });
        const fileURL = URL.createObjectURL(file);
        window.open(fileURL);
      },
      error: (error) => {
        this.configService.showErrorAlert('Erreur lors du téléchargement du Réçu:');
        // Handle error here, such as displaying an error message to the user  
      }
    });
  }

  ModelEditPaiement(id: any) {
    this.formPartiel.get('payment_id')?.setValue(id);
    this.payStudentService.showPaiement(id).subscribe((data) => {
      this.priceTotal = data.data['price_total'];
      this.priceGet = data.data['price_get'];
      this.priceReste = data.data['price_reste'];
    });
  }

  ModelShowPaiement(id: any) {
    this.payStudentService.showPaiement(id).subscribe((data: any) => {
      this.paiement_details = data.data;
    });
  }

  // In your component class
  onCheckboxChange(event: any) {
    const isChecked = event.target.checked;
    const matiereId = event.target.value;
    const matiereIdArray = this.formNew.get('classe_id') as FormArray;

    if (isChecked) {
      // Add matiere ID to the form array
      matiereIdArray.push(this.fb.control(matiereId));
    } else {
      // Remove matiere ID from the form array
      const index = matiereIdArray.controls.findIndex((control: AbstractControl) => control.value === matiereId);
      if (index !== -1) {
        matiereIdArray.removeAt(index);
      }
    }
  }

}
