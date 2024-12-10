import { Component, inject, OnInit } from '@angular/core';
import { AuthService } from '../../auth/auth.service';
import { HeaderService } from '../../services/header.service';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Header } from '../../model/header';
import { ConfigService } from '../../services/config.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent implements OnInit {
  private readonly authService = inject(AuthService);
  private readonly headerService = inject(HeaderService);

  public retard_paiement!: number;
  public incomplet_paiement!: number;
  public total_paiement!: number;

  constructor(private configService: ConfigService) {}
  ngOnInit(): void {
    this.getData(); //this for display data
  }

  logout(): void {
    this.authService.logout();
  }
  getData(): void {
    this.headerService.getAll().subscribe({
      next: (data: Header | null) => {
        if (data) {
          this.retard_paiement = data.retard_paiement || 0;
          this.incomplet_paiement = data.incomplet_paiement || 0;
          this.total_paiement = this.incomplet_paiement + this.retard_paiement;
        } else {
          // Si data est null, gérer le cas ici si nécessaire
          this.retard_paiement = 0;
          this.incomplet_paiement = 0;
          this.total_paiement = 0;
        }
      },
      error: () => {
        this.configService.showErrorAlert(
          'Une erreur est survenue lors de la récupération des donnes.',
        );
      },
    });
  }
}
