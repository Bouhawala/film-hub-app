import { Injectable, Signal, signal } from "@angular/core";

@Injectable({
  providedIn: 'root'
})
export class ThemeService {

  private readonly THEME_KEY = 'theme';
  private readonly isDark = signal(this.getInitialTheme());

  private getInitialTheme(): boolean {
    const stored = localStorage.getItem(this.THEME_KEY);
    if (stored) return stored === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  isDarkMode(): Signal<boolean> {
    return this.isDark.asReadonly();
  }

  toggleTheme(): void {
    this.isDark.update(dark => !dark);
    localStorage.setItem(this.THEME_KEY, this.isDark() ? 'dark' : 'light');
    this.applyTheme();
  }

  applyTheme(): void {
    document.documentElement.classList.toggle('dark-theme', this.isDark());
    document.body.classList.toggle('dark-theme', this.isDark());
  }

  init(): void {
    this.applyTheme();
  }
}