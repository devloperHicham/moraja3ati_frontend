import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { SharedModule } from '../../../../share/shared.model';
import { NgxSpinnerService } from 'ngx-spinner';
import { ConfigService } from '../../../../services/config.service';
import { UserService } from '../../services/user.service';
import { SchoolService } from '../../../settings/services/school.service';
import { School } from '../../../settings/models/school';
import { ApiResponse } from '../../../../model/api-response';

@Component({
  selector: 'app-add-users',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './add-users.component.html',
  styleUrl: './add-users.component.css',
})
export class AddUsersComponent implements OnInit {
  form!: FormGroup;
  submitted = false;
  schools: School[] = [];

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private schoolService: SchoolService,
    private configService: ConfigService,
    private actRoute: ActivatedRoute,
    private router: Router,
    private spinner: NgxSpinnerService,
  ) {}

  ngOnInit(): void {
    this.getSchools(); //this for display data
    this.form = this.fb.group({
      name: new FormControl('', [
        Validators.required,
        Validators.pattern('^([a-zA-ZêéèëàöÉÈÊÀÖËç ]{8,45})$'),
      ]),
      email: [
        '',
        [
          Validators.pattern(
            '^[a-zA-ZêéèëàöÉÈÊÀÖË0-9-_.]+@[a-zA-ZêéèëàöÉÈÊÀÖË0-9-_.]+.[a-z]{2,3}$',
          ),
        ],
      ],
      school_id: ['', [Validators.required]],
      role_id: ['', [Validators.required]],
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
      this.configService.showErrorAlert(
        'Veuillez corriger les erreurs dans le formulaire.',
      );
      return;
    }
    this.spinner.show();
    this.userService.create(this.form.value).subscribe({
      next: (res: ApiResponse<void>) => {
        this.spinner.hide();
        if (res.success) {
          this.configService.showSuccessAlert(res.message || 'Action réussie.');
          this.router.navigateByUrl('users');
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
  getSchools(): void {
    this.schoolService.getAll().subscribe({
      next: (data: School[]) => {
        this.schools = data;
      },
      error: () => {
        this.configService.showErrorAlert(
          'Une erreur est survenue lors de la récupération des donnes.',
        );
      },
    });
  }

  getDataSchool(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.form.get('school_id')?.setValue(target.value);
  }

  getDataRole(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.form.get('role_id')?.setValue(target.value);
  }
}
