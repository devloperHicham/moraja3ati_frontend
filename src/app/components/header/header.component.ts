import { Component, inject } from '@angular/core';
import { AuthService } from '../../auth/auth.service';
import { HeaderService } from '../../services/header.service';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  
  private readonly authService = inject(AuthService);
  private readonly headerService = inject(HeaderService);

  public retard_paiement !: number;
  public incomplet_paiement !: number;
  public total_paiement !: number;

  ngOnInit(): void {
    this.getData(); //this for display data
  }

  logout(): void {
    this.authService.logout();
  }

  getData() {
    this.headerService.getAll().subscribe((data) => {
      this.retard_paiement = data.data.retard_paiement;
      this.incomplet_paiement = data.data.incomplet_paiement;
      this.total_paiement = (data.data.incomplet_paiement + data.data.retard_paiement);
    });
  }
}
