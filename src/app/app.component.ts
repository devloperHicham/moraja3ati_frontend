import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { NavComponent } from './components/nav/nav.component';
import { AuthService } from './auth/auth.service';
import { FooterComponent } from "./components/footer/footer.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, HeaderComponent, NavComponent, FooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Moraja3ati';

  private timeout: any;
  private currentRoute!: string;
  currentYear: number = new Date().getFullYear();

  constructor(private authService: AuthService, private router: Router) {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.currentRoute = event.urlAfterRedirects;
      }
    });
    this.resetTimeout();
  }

  isAuthPage(): boolean {
    // Adjust this condition to match the routes of your authentication pages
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
