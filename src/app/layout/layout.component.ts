import { Component, HostListener, OnInit, ViewChild } from '@angular/core';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { ThemeService } from '../services/theme.service';
import { AuthService } from '../services/auth.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule, MatSidenav } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';

@Component({
  selector: 'app-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.css'],
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatToolbarModule,
    MatSidenavModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
    MatTooltipModule,
    MatSnackBarModule,
    MatMenuModule,
    MatDividerModule
  ]
})
export class LayoutComponent implements OnInit {
  @ViewChild('sidenav') sidenav!: MatSidenav;
  isMobile = window?.innerWidth < 900;
  deferredPrompt: any = null;
  showInstall = false;

  constructor(
    private themeService: ThemeService,
    private authService: AuthService
    , private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.checkViewport();
    window.addEventListener('beforeinstallprompt', (e: any) => {
      e.preventDefault();
      this.deferredPrompt = e;
      this.showInstall = true;
    });

    window.addEventListener('appinstalled', () => {
      this.snackBar.open('App installed', 'Close', { duration: 3000 });
      this.deferredPrompt = null;
      this.showInstall = false;
    });
  }

  @HostListener('window:resize')
  onResize(): void {
    this.checkViewport();
  }

  private checkViewport(): void {
    this.isMobile = window.innerWidth < 900;
    if (!this.isMobile) {
      this.sidenav?.close();
    }
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  isDarkMode(): boolean {
    return this.themeService.isDarkMode();
  }

  getUsername(): string {
    return this.authService.getUsername();
  }

  logout(): void {
    this.authService.logout();
  }

  toggleSidenav(): void {
    if (this.isMobile) {
      this.sidenav?.toggle();
    }
  }

  async promptInstall(): Promise<void> {
    if (!this.deferredPrompt) return;
    this.deferredPrompt.prompt();
    const choice = await this.deferredPrompt.userChoice;
    if (choice && choice.outcome === 'accepted') {
      this.snackBar.open('Installation started', 'Close', { duration: 3000 });
    }
    this.deferredPrompt = null;
    this.showInstall = false;
  }

  closeSidenav(): void {
    if (this.isMobile) {
      this.sidenav?.close();
    }
  }
}
