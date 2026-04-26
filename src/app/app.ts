import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Topbar } from './shared/components/topbar/topbar';
import { Footer } from './shared/components/footer/footer';
import { ThemeService } from './core/theme/theme.service';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Topbar, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('film-hub-app');
  private readonly themeService = inject(ThemeService);
  private readonly translate = inject(TranslateService);

  constructor() {
    this.themeService.init();
    this.translate.addLangs(['en', 'fr', 'de']);
    this.translate.use('en');
  }
}
