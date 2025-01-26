import { Component, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { NavComponent } from './components/nav/nav.component';
import { AuthService } from './auth/auth.service';
import { Header } from './model/header';
import { HeaderService } from './services/header.service';
import { ConfigService } from './services/config.service';
import { filter } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, HeaderComponent, NavComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  title = 'Moraja3ati';

  private timeout!: ReturnType<typeof setTimeout>;
  private currentRoute!: string;
  currentYear: number = new Date().getFullYear();
  retard_paiement = 0;
  incomplet_paiement = 0;
  total_paiement = 0;

  constructor(
    private authService: AuthService,
    private router: Router,
    private headerService: HeaderService,
    private configService: ConfigService,
  ) {}

  ngOnInit(): void {
    this.fetchHeaderData();
    this.currentRoute = this.router.url;
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe((event) => {
        this.currentRoute = (event as NavigationEnd).urlAfterRedirects;
      });
    this.resetTimeout();
  }

  private fetchHeaderData(): void {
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

  isAuthPage(): boolean {
    return this.currentRoute === '/login';
  }

  @HostListener('window:mousemove')
  @HostListener('window:keydown')
  resetTimeout() {
    clearTimeout(this.timeout);
    this.timeout = setTimeout(() => {
      this.authService.logout();
    }, 600000); // 5 minutes
  }
}
