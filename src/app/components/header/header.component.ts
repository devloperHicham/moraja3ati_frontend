import { Component, Input } from '@angular/core';
import { AuthService } from '../../auth/auth.service';
@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  @Input() retard_paiement = 0;
  @Input() incomplet_paiement = 0;
  @Input() total_paiement = 0;

  constructor(private authService: AuthService) {}

  logout(): void {
    this.authService.logout();
  }
}
