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
import { User } from '../../model/user';
import { ApiResponse } from '../../../../model/api-response';

@Component({
  selector: 'app-edit-users',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './edit-users.component.html',
  styleUrl: './edit-users.component.css',
})
export class EditUsersComponent implements OnInit {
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
    this.getData(); //this for display data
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
      active: ['', [Validators.required]],
    });
  }
  //@return response()
  get f() {
    return this.form.controls;
  }
  getData() {
    const id = +this.actRoute.snapshot.paramMap.get('id')!;
    this.userService.show(id).subscribe({
      next: (data: User | null) => {
        if (!data) {
          this.router.navigateByUrl('levels');
          return;
        }
        this.form.setValue({
          name: data.name,
          email: data.email,
          school_id: data.school_id,
          role_id: data.role_id,
          active: data.active,
        });
      },
      error: () => {
        this.configService.showErrorAlert(
          'Une erreur est survenue lors de la récupération des donnes.',
        );
      },
    });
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
    const id = +this.actRoute.snapshot.paramMap.get('id')!;
    this.userService.update(id, this.form.value).subscribe({
      next: (res: ApiResponse<void>) => {
        this.spinner.hide();
        if (res.success) {
          this.configService.showSuccessAlert(res.message || 'Action réussie.');
          this.router.navigateByUrl('levels');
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
  getDataSchool(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.form.get('school_id')?.setValue(target.value);
  }

  getDataRole(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.form.get('role_id')?.setValue(target.value);
  }
  getDataActive(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.form.get('active')?.setValue(target.value);
  }
  getSchools(): void {
    this.schoolService.getAll().subscribe({
      next: (data: School[]) => {
        this.schools = data;
        this.form.get('school_id')?.setValue(''); // Clear the teacher_id field
      },
      error: () => {
        this.configService.showErrorAlert(
          'Une erreur est survenue lors de la récupération des donnes.',
        );
      },
    });
  }
}
