import { Component } from '@angular/core';
import Swal from 'sweetalert2';
import { SharedModule } from '../../../../share/shared.model';
import DataTable from 'datatables.net-dt';
import { ConfigService } from '../../../../services/config.service';
import { AffectStudentService } from '../../services/affect-student.service';

@Component({
  selector: 'app-index-affect-student',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './index-affect-student.component.html',
  styleUrl: './index-affect-student.component.css'
})
export class IndexAffectStudentComponent {
  groupes: any = [];
  dtOptions: any = {};

  constructor(private affectStudentService: AffectStudentService, private configService:ConfigService) { }

  ngOnInit(): void {
    this.getdata();
  }

  getdata() {
    this.affectStudentService.getAll().subscribe((data: any) => {
      this.groupes = data.data;
      if (this.groupes && this.groupes.length > 0) { // Check if data exists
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
}
