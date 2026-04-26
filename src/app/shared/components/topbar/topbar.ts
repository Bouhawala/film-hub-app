import { Component, computed, inject, signal } from "@angular/core";
import { Router, RouterLink } from "@angular/router";
import { AuthService } from "../../../core/auth/auth.service";
import { MatToolbarModule } from "@angular/material/toolbar";
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { MatMenuModule } from "@angular/material/menu";
import { ThemeService } from "../../../core/theme/theme.service";
import { TranslateModule, TranslateService } from "@ngx-translate/core";
import { GB, DE, FR } from 'country-flag-icons/string/3x2';
import { DomSanitizer, SafeHtml } from "@angular/platform-browser";
import { TokenService } from "../../../core/auth/token.service";

@Component({
  selector: 'app-topbar',
  imports: [
    RouterLink,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    TranslateModule
  ],
  templateUrl: './topbar.html',
  styleUrl: './topbar.scss'
})
export class Topbar {

  private readonly authService = inject(AuthService);
  private readonly tokenService = inject(TokenService);
  private readonly themeService = inject(ThemeService);
  private readonly sanitizer = inject(DomSanitizer);
  private readonly translateService = inject(TranslateService);
  private readonly router = inject(Router);

  protected readonly currentLang = signal('en');
  protected readonly isDarkMode = computed(() => this.themeService.isDarkMode()());
  protected readonly isAuthenticated = computed(() => this.authService.isAuthenticated());
  protected readonly languages: { code: string; flag: SafeHtml; label: string }[] = [
    { code: 'en', flag: this.sanitizer.bypassSecurityTrustHtml(GB), label: 'English' },
    { code: 'de', flag: this.sanitizer.bypassSecurityTrustHtml(DE), label: 'Deutsch' },
    { code: 'fr', flag: this.sanitizer.bypassSecurityTrustHtml(FR), label: 'Français' }
  ];

  protected readonly username = computed(() => 
    this.tokenService.getUsername()
  );

  protected toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  protected switchLanguage(lang: string): void {
    this.currentLang.set(lang);
    this.translateService.use(lang);
  }

  protected navigateToFavorites(): void {
    this.router.navigate(['/films'], { queryParams: { favorites: true } });
  }
  
  protected getCurrentLangFlag(): SafeHtml {
    return this.languages.find(l => l.code === this.currentLang())?.flag ?? this.sanitizer.bypassSecurityTrustHtml(GB);
  }

  protected logout(): void {
    this.authService.logout();
  }
}