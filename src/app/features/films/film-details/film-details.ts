import { DecimalPipe, UpperCasePipe } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { FilmService } from '../film.service';
import { FavoriteService } from '../../../core/auth/favorite.service';
import { ActivatedRoute, Router } from '@angular/router';
import { FilmDetail } from '../models/film-detail';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-film-details',
  imports: [
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatChipsModule,
    TranslateModule,
    DecimalPipe,
    UpperCasePipe
  ],
  templateUrl: './film-details.html',
  styleUrl: './film-details.scss'
})
export class FilmDetails implements OnInit {

  private readonly filmsService = inject(FilmService);
  private readonly favoritesService = inject(FavoriteService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  protected readonly film = signal<FilmDetail | null>(null);
  protected readonly isLoading = signal(false);
  protected readonly errorMessage = signal('');

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.loadFilm(id);
  }

  private loadFilm(id: number): void {
    this.isLoading.set(true);
    this.filmsService.getFilmById(id).subscribe({
      next: (film) => {
        this.film.set(film);
        this.isLoading.set(false);
      },
      error: (err) => {
        this.errorMessage.set(err.error?.message ?? 'Failed to load film');
        this.isLoading.set(false);
      }
    });
  }

  protected isFavorite(): boolean {
    return this.film() ? this.favoritesService.isFavorite(this.film()!.id) : false;
  }

  protected toggleFavorite(): void {
    if (this.film()) {
      this.favoritesService.toggleFavorite(this.film()!.id);
    }
  }

  protected goBack(): void {
    this.router.navigate(['/films']);
  }
}