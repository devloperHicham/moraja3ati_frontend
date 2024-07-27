import { Component } from '@angular/core';
import Swal from 'sweetalert2';
import { SharedModule } from '../../../../share/shared.model';
import DataTable from 'datatables.net-dt';
import { UserService } from '../../services/user.service';
import { ConfigService } from '../../../../services/config.service';

@Component({
  selector: 'app-index-users',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './index-users.component.html',
  styleUrl: './index-users.component.css'
})
export class IndexUsersComponent {
  users: any = [];
  dtOptions: any = {};

  constructor(private userService: UserService, private configService:ConfigService) { }

  ngOnInit(): void {
    this.getdata();
  }

  getdata() {
    this.userService.getAll().subscribe((data: any) => {
      this.users = data.data;
      if (this.users && this.users.length > 0) { // Check if data exists
        setTimeout(() => {
          new DataTable('#datatables', {
            pagingType: 'full_numbers',
            pageLength: 15,
            processing: true,
            lengthMenu: [15, 30, 45],
            order: [[1, "desc"]]
          });
        }, 1)
      }
    });
  }
  delete(id: any, i: any) {
    Swal.fire({
      title: 'Êtes-vous sûr de vouloir désactiver ce compte ?',
      icon: 'error',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Oui',
      cancelButtonText: 'Non'
    }).then((result) => {
      if (result.isConfirmed) {
        this.userService.delete(id).subscribe((data: any) => {
          if (data == 500) {
            this.configService.showErrorAlert('Erreur Les données ne sont pas supprimé');
          }
          if (data == 600) {
            this.configService.showErrorAlert('Les données déjà liées avec d\'autres');
          }
          if (data == 404) {
            this.configService.showErrorAlert('les données pas trouvé.');
          }
          if (data == 200) {
            // Remove the deleted row from the DataTable
            this.users.splice(i, 1);
            this.configService.showSuccessAlert('La suppression avec enregistrement effectuée.');
          }
        });
      }
    })
  }
}
